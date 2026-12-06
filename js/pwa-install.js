// js/pwa-install.js
(function () {
  let deferredPrompt = null;
  const installButton = () => document.getElementById("btn-instalar-app");

  function isInstalled() {
    const standalone = typeof window.matchMedia === "function" &&
      window.matchMedia("(display-mode: standalone)").matches;
    return standalone || navigator.standalone === true;
  }

  function updateInstallButton() {
    const btn = installButton();
    if (btn) btn.hidden = isInstalled();
  }

  function showInstallInstructions() {
    const isAppleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const instructions = isAppleMobile
      ? "Para instalar AstroAula en iPhone o iPad, abre esta página en Safari, toca Compartir y elige «Añadir a pantalla de inicio»."
      : /Android/i.test(navigator.userAgent)
        ? "En Chrome para Android, abre el menú ⋮ y elige «Instalar aplicación» o «Añadir a pantalla de inicio»."
        : "Abre el menú de tu navegador y elige «Instalar aplicación» o «Añadir a pantalla de inicio».";

    window.alert(instructions);
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    updateInstallButton();
  });

  async function instalarApp() {
    if (isInstalled()) {
      updateInstallButton();
      return;
    }

    if (!deferredPrompt) {
      showInstallInstructions();
      return;
    }

    const promptEvent = deferredPrompt;
    deferredPrompt = null;
    await promptEvent.prompt();
    await promptEvent.userChoice;
  }

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    const btn = installButton();
    if (btn) btn.hidden = true;
  });

  updateInstallButton();
  window.AstroPWA = { instalarApp };
})();