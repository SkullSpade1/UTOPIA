// Offline app shell. Caches what the app needs after the first visit.

const CACHE_NAME = "records-vault-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./app/app.js",
  "./app/vault.js",
  "./app/crypto.js",
  "./app/storage.js",
  "./app/format.js",
  "./app/bytes.js",
  "./app/recovery.js",
  "./app/styles.css",
  "./manifest.webmanifest",
  "./icons/icon.svg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(
      (cached) =>
        cached ||
        fetch(event.request).then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
    )
  );
});
