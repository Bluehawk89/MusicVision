const CACHE_NAME = "musicvision-shell-v17";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./data/channels.js",
  "./data/commercials.js",
  "./data/ticker.js",
  "./data/changelog.js",
  "./data/extras.js",
  "./js/audio.js",
  "./js/app.js",
  "./assets/images/mtv-80s-bumper.jpg",
  "./assets/images/mtv-90s-bumper.jpg",
  "./assets/images/mtv-2000s-bumper.jpg",
  "./assets/images/test-card.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const url = event.request.url;
  // Never intercept cross-origin Archive.org video/metadata requests
  if (!url.startsWith(self.location.origin)) return;
  event.respondWith(
    fetch(event.request)
      .then((resp) => {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then((c) => c.put(event.request, clone)).catch(() => {});
        return resp;
      })
      .catch(() => caches.match(event.request))
  );
});
