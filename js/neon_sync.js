// ==============================================================================
// ELECTROMAX - SINCRONIZACIÓN EN TIEMPO REAL CON NEON POSTGRESQL
// Mantiene el diseño intacto y conserva localStorage como respaldo instantáneo.
// ==============================================================================
(function () {
  const isHttp = typeof window !== 'undefined' && /^https?:$/i.test(window.location?.protocol || '');
  let syncTimer = null;
  let pollTimer = null;
  let retryHealthTimer = null;
  let lastPayload = '';
  let lastUpdatedAt = '';
  let pendingRemoteState = null;
  let remoteEnabled = isHttp && typeof window.fetch === 'function';
  let neonConfigured = false;
  let isPulling = false;
  let hasUnsavedChanges = false;

  function setStatusBadge(isOnline, label, detail = '') {
    const el = document.getElementById('connectionStatus');
    if (!el) return;
    const dotColor = isOnline ? '#36d399' : '#f8c94c';
    el.innerHTML = `<i class="dot" style="background:${dotColor};box-shadow:0 0 8px ${dotColor};"></i> ${label}`;
    if (detail) el.title = detail;
  }

  if (!isHttp || typeof window.fetch !== 'function') {
    setStatusBadge(false, 'Modo local · v2.1', 'Abierto como archivo local (file://). Debes abrirlo desde el servidor web (HTTPS o localhost).');
    return;
  }

  function isUserEditing() {
    const active = document.activeElement;
    if (active && ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName)) return true;
    if (document.querySelector('dialog[open]')) return true;
    return false;
  }

  function applyIfSafe(remoteState, updatedAt) {
    if (!remoteState || typeof window.applyRemoteState !== 'function') return;
    if (isUserEditing()) {
      pendingRemoteState = { state: remoteState, updatedAt: updatedAt || '' };
      return;
    }
    pendingRemoteState = null;
    if (updatedAt) lastUpdatedAt = updatedAt;
    lastPayload = JSON.stringify(remoteState);
    window.applyRemoteState(remoteState);
  }

  function handleSessionExpired() {
    stopRealtimePolling();
    if (typeof window.toast === 'function') {
      window.toast('Sesión expirada en el servidor. Inicia sesión para sincronizar entre dispositivos.');
    }
    if (typeof window.clearLocalSessionOnly === 'function') {
      window.clearLocalSessionOnly();
    }
  }

  async function pushState(snapshotJson, useKeepalive) {
    if (!remoteEnabled || !snapshotJson || snapshotJson === lastPayload) return;
    try {
      const res = await fetch('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: snapshotJson,
        keepalive: Boolean(useKeepalive)
      });
      if (res.status === 503 || res.status === 404) {
        remoteEnabled = false;
        neonConfigured = false;
        setStatusBadge(false, 'Modo local · v2.1');
        return;
      }
      if (res.status === 401) {
        if (neonConfigured && !useKeepalive) {
          handleSessionExpired();
        }
        return;
      }
      if (res.ok) {
        lastPayload = snapshotJson;
        hasUnsavedChanges = false;
        const data = await res.json().catch(() => null);
        if (data && data.updatedAt) lastUpdatedAt = data.updatedAt;
      }
    } catch {
      // Error temporal de red: reintentará en el siguiente guardado/sincronización
    }
  }

  window.syncStateToNeon = function (dbObj) {
    if (!remoteEnabled || !dbObj) return;
    let json = '';
    try {
      json = JSON.stringify(dbObj);
    } catch {
      return;
    }
    if (json === lastPayload) return;
    hasUnsavedChanges = true;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      pushState(json, false);
    }, 200);
  };

  window.neonLogin = async function (username, password) {
    if (typeof window.fetch !== 'function' || !isHttp) {
      return { localFallback: true };
    }
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ action: 'login', username, password })
      });
      if (res.status === 503 || res.status === 404) {
        remoteEnabled = false;
        neonConfigured = false;
        setStatusBadge(false, 'Modo local · v2.1');
        return { localFallback: true };
      }
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.ok) {
        remoteEnabled = true;
        neonConfigured = true;
        setStatusBadge(true, 'En línea · Tiempo real');
        if (data.state) lastPayload = JSON.stringify(data.state);
        startRealtimePolling();
        return { ok: true, user: data.user, state: data.state };
      }
      return { ok: false, error: data?.error || 'Credenciales incorrectas.' };
    } catch {
      return { localFallback: true };
    }
  };

  window.neonSetup = async function (payload) {
    if (typeof window.fetch !== 'function' || !isHttp) {
      return { localFallback: true };
    }
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ action: 'setup', ...payload })
      });
      if (res.status === 503 || res.status === 404) {
        remoteEnabled = false;
        neonConfigured = false;
        setStatusBadge(false, 'Modo local · v2.1');
        return { localFallback: true };
      }
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.ok) {
        remoteEnabled = true;
        neonConfigured = true;
        setStatusBadge(true, 'En línea · Tiempo real');
        if (data.state) lastPayload = JSON.stringify(data.state);
        startRealtimePolling();
        return { ok: true, user: data.user, state: data.state };
      }
      return { ok: false, error: data?.error || 'No se pudo completar la configuración inicial.' };
    } catch {
      return { localFallback: true };
    }
  };

  window.neonLogout = async function () {
    stopRealtimePolling();
    if (!neonConfigured) return;
    try {
      await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ action: 'logout' })
      });
    } catch {
      // Ignorar errores de red al cerrar sesión
    }
  };

  async function pullLatestState(isInitial) {
    if (!remoteEnabled || !neonConfigured || isPulling || hasUnsavedChanges) return;
    if (!isInitial && document.visibilityState === 'hidden') return;
    if (pendingRemoteState && !isUserEditing()) {
      applyIfSafe(pendingRemoteState.state, pendingRemoteState.updatedAt);
      return;
    }
    isPulling = true;
    try {
      const res = await fetch('/api/state', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        credentials: 'same-origin',
        cache: 'no-store'
      });
      if (res.status === 401) {
        if (typeof window.clearLocalSessionOnly === 'function') {
          window.clearLocalSessionOnly();
        }
        return;
      }
      if (!res.ok) return;
      const data = await res.json().catch(() => null);
      if (hasUnsavedChanges) return;
      if (data && data.ok && data.state) {
        const snap = JSON.stringify(data.state);
        if (snap !== lastPayload || (data.updatedAt && data.updatedAt !== lastUpdatedAt)) {
          applyIfSafe(data.state, data.updatedAt);
        }
      }
    } catch {
      // Error temporal de red: reintenta en el próximo ciclo
    } finally {
      isPulling = false;
    }
  }

  function startRealtimePolling() {
    if (pollTimer || !neonConfigured) return;
    pollTimer = setInterval(() => {
      pullLatestState(false);
    }, 3000);
  }

  function stopRealtimePolling() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  async function initNeonSync() {
    try {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const tId = ctrl ? setTimeout(() => ctrl.abort(), 15000) : null;
      const healthRes = await fetch('/api/health', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
        signal: ctrl ? ctrl.signal : undefined
      });
      if (tId) clearTimeout(tId);

      if (healthRes.status === 404 || healthRes.status === 503) {
        remoteEnabled = false;
        neonConfigured = false;
        setStatusBadge(
          false,
          'Modo local · v2.1',
          healthRes.status === 404
            ? 'Este hosting no ejecuta el servidor Node/API (/api/health -> 404). Usa Render, Railway o Vercel en lugar de GitHub Pages.'
            : 'Falta configurar DATABASE_URL en las variables de entorno del servidor.'
        );
        return;
      }

      const health = await healthRes.json().catch(() => null);
      if (!health || !health.configured) {
        remoteEnabled = false;
        neonConfigured = false;
        setStatusBadge(false, 'Modo local · v2.1', 'Falta configurar DATABASE_URL en .env o en el hosting.');
        return;
      }

      if (retryHealthTimer) {
        clearTimeout(retryHealthTimer);
        retryHealthTimer = null;
      }

      neonConfigured = true;
      remoteEnabled = true;
      setStatusBadge(true, 'En línea · Tiempo real');
      if (typeof window.setNeonStatus === 'function') {
        window.setNeonStatus({ configured: true, initialized: Boolean(health.initialized) });
      }

      await pullLatestState(true);
      startRealtimePolling();
    } catch {
      // Si el servidor estaba despertando (cold start) o sin red temporal, reintentar sin apagar Neon
      setStatusBadge(false, 'Reconectando...');
      if (!retryHealthTimer) {
        retryHealthTimer = setTimeout(() => {
          retryHealthTimer = null;
          initNeonSync();
        }, 8000);
      }
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && neonConfigured) {
      pullLatestState(false);
    }
  });

  window.addEventListener('focus', () => {
    if (neonConfigured) pullLatestState(false);
  });

  window.addEventListener('pagehide', () => {
    if (!remoteEnabled || typeof window.getLocalStateSnapshot !== 'function') return;
    const snap = window.getLocalStateSnapshot();
    if (snap && snap !== lastPayload) pushState(snap, true);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNeonSync, { once: true });
  } else {
    initNeonSync();
  }
})();
