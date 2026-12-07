// build-trigger: 2026-12-08T02:55
// NexTR Kasa Defteri — Network-Only Service Worker (Önbellek Kapalı / Anında Güncelleme)
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin === self.location.origin) {
    e.respondWith(fetch(e.request, { cache: "no-store" }));
  } else {
    e.respondWith(fetch(e.request));
  }
});
