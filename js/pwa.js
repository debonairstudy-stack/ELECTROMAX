// ==============================================================================
// ELECTROMAX - INSTALACIÓN COMO APP (PWA)
// Botón flotante inferior izquierdo con logo.jpeg e instalación con nombre ELECTROMAX
// ==============================================================================
(function () {
  const btn = document.getElementById('pwaInstallBtn');
  if (!btn) return;

  let deferredPrompt = null;
  let pendingClickInstall = false;

  function isStandalone() {
    return (
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true
    );
  }

  function hideBtn() {
    btn.classList.add('hidden');
  }

  function showMsg(msg) {
    if (typeof window.toast === 'function') {
      window.toast(msg);
    } else {
      alert(msg);
    }
  }

  async function triggerNativeInstall() {
    if (!deferredPrompt) return false;
    try {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (choice && choice.outcome === 'accepted') {
        hideBtn();
        showMsg('Instalando ELECTROMAX...');
      }
      return true;
    } catch {
      return false;
    }
  }

  if (isStandalone()) {
    hideBtn();
    return;
  }

  const isHttp = /^https?:$/i.test(window.location?.protocol || '');
  if (isHttp && 'serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    btn.classList.remove('hidden');
    if (pendingClickInstall) {
      pendingClickInstall = false;
      triggerNativeInstall();
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    pendingClickInstall = false;
    hideBtn();
    showMsg('¡ELECTROMAX se instaló como aplicación!');
  });

  btn.addEventListener('click', async () => {
    if (await triggerNativeInstall()) return;

    if (isHttp && 'serviceWorker' in navigator) {
      pendingClickInstall = true;
      await new Promise((r) => setTimeout(r, 1200));
      pendingClickInstall = false;
      if (await triggerNativeInstall()) return;
    }

    const ua = navigator.userAgent || '';
    const isIos = /iPad|iPhone|iPod/i.test(ua) && !window.MSStream;
    if (isIos) {
      showMsg('En iPhone/iPad: toca Compartir y luego "Agregar a pantalla de inicio" para instalar ELECTROMAX.');
    } else if (!isHttp) {
      showMsg('Para instalar ELECTROMAX como app, abre la página desde HTTPS o http://localhost:3000.');
    } else {
      showMsg('En tu navegador, abre el menú (⋮) o el ícono de instalar en la barra de direcciones y elige "Instalar ELECTROMAX".');
    }
  });
})();
