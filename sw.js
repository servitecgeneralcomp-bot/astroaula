const CACHE_NAME = "astroaula-cache-v10";
const ASSETS = [
  "./",
  "./index.html",
  "./portada.html",
  "./manifest.json",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./css/styles.css",
  "./css/portada.css",
  "./js/curriculum-primaria.js",
  "./js/curriculum-media.js",
  "./js/generators-primaria.js",
  "./js/generators-media.js",
  "./js/scratchpad.js",
  "./js/pwa-install.js",
  "./js/app.js"
];

async function precache() {
  const cache = await caches.open(CACHE_NAME);
  await Promise.all(ASSETS.map(async (asset) => {
    const clean = new URL(asset, self.registration.scope);
    const bust = new URL(clean.href);
    bust.searchParams.set("astro-cache", CACHE_NAME);
    const response = await fetch(bust.href, { cache: "reload" });
    if (!response.ok) throw new Error("No se pudo guardar " + asset);
    await cache.put(clean.href, response);
  }));
}

self.addEventListener("install", (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.ok && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request).then((hit) => hit || caches.match("./portada.html") || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        })
        .catch(() => Response.error());
    })
  );
});
