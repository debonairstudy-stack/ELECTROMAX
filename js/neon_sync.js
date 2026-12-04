// ==============================================================================
// ELECTROMAX - SINCRONIZACIÓN SEGURA Y TRANSPARENTE CON NEON POSTGRESQL
// Mantiene el diseño intacto y conserva localStorage como respaldo instantáneo.
// ==============================================================================
(function () {
  const isHttp = typeof window !== 'undefined' && /^https?:$/i.test(window.location?.protocol || '');
  if (!isHttp || typeof window.fetch !== 'function') return;

  let syncTimer = null;
  let lastPayload = '';
  let remoteEnabled = true;
  let neonConfigured = false;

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
        return;
      }
      if (res.status === 401) {
        return;
      }
      if (res.ok) {
        lastPayload = snapshotJson;
      }
    } catch {
      // Sin conexión o servidor local estático: localStorage sigue funcionando normalmente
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
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      pushState(json, false);
    }, 450);
  };

  window.neonLogin = async function (username, password) {
    if (!remoteEnabled && !neonConfigured) {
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
        return { localFallback: true };
      }
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.ok) {
        remoteEnabled = true;
        neonConfigured = true;
        if (data.state) lastPayload = JSON.stringify(data.state);
        return { ok: true, user: data.user, state: data.state };
      }
      return { ok: false, error: data?.error || 'Credenciales incorrectas.' };
    } catch {
      return { localFallback: true };
    }
  };

  window.neonSetup = async function (payload) {
    if (!remoteEnabled && !neonConfigured) {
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
        return { localFallback: true };
      }
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.ok) {
        remoteEnabled = true;
        neonConfigured = true;
        if (data.state) lastPayload = JSON.stringify(data.state);
        return { ok: true, user: data.user, state: data.state };
      }
      return { ok: false, error: data?.error || 'No se pudo completar la configuración inicial.' };
    } catch {
      return { localFallback: true };
    }
  };

  window.neonLogout = async function () {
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

  async function pullStateFromNeon() {
    try {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const tId = ctrl ? setTimeout(() => ctrl.abort(), 3500) : null;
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
        return;
      }

      const health = await healthRes.json().catch(() => null);
      if (!health || !health.configured) {
        remoteEnabled = false;
        neonConfigured = false;
        return;
      }

      neonConfigured = true;
      remoteEnabled = true;
      if (typeof window.setNeonStatus === 'function') {
        window.setNeonStatus({ configured: true, initialized: Boolean(health.initialized) });
      }

      if (!health.initialized) return;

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
      if (data && data.ok && data.state && typeof window.applyRemoteState === 'function') {
        lastPayload = JSON.stringify(data.state);
        window.applyRemoteState(data.state);
      }
    } catch {
      // Modo offline o servidor sin API: continúa con localStorage
    }
  }

  window.addEventListener('pagehide', () => {
    if (!remoteEnabled || typeof window.getLocalStateSnapshot !== 'function') return;
    const snap = window.getLocalStateSnapshot();
    if (snap && snap !== lastPayload) pushState(snap, true);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pullStateFromNeon, { once: true });
  } else {
    pullStateFromNeon();
  }
})();
