// js/pwa-install.js
(function () {
  let deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const btn = document.getElementById("btn-instalar-app");
    if (btn) btn.hidden = false;
  });

  async function instalarApp() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    const btn = document.getElementById("btn-instalar-app");
    if (btn) btn.hidden = true;
  }

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    const btn = document.getElementById("btn-instalar-app");
    if (btn) btn.hidden = true;
  });

  window.AstroPWA = { instalarApp };
})();