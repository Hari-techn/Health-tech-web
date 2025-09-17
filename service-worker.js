const CACHE_NAME = 'rha-cache-v2';
const ASSETS = [
  '/',
  '/rural-health-assistant/login.html',
  '/rural-health-assistant/login.css',
  '/rural-health-assistant/login.js',
  '/rural-health-assistant/index.html',
  '/rural-health-assistant/styles.css',
  '/rural-health-assistant/app.js',
  '/rural-health-assistant/manifest.webmanifest',
  '/rural-health-assistant/i18n/en.json','/rural-health-assistant/i18n/hi.json','/rural-health-assistant/i18n/ta.json','/rural-health-assistant/i18n/te.json','/rural-health-assistant/i18n/bn.json',
  '/rural-health-assistant/data/protocols.json','/rural-health-assistant/data/drugs.json','/rural-health-assistant/data/interactions.json','/rural-health-assistant/data/symptoms.json'
];
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
    ))
  );
  self.clients.claim();
});
self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  event.respondWith(
    caches.match(request).then((cached) => {
      const fetchPromise = fetch(request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, responseClone));
        }
        return networkResponse;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
