const CACHE_NAME = '3l-solver-v10';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.jpg',
  './icons/icon-512.jpg',
  './images/pants.svg',
  './images/cape.svg',
  './images/maplestory_leaf.svg'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
