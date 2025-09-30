const CACHE_NAME = 'maya-hunt-v1';
const urlsToCache = [
  '/maya-hunt/',
  '/maya-hunt/index.html',
  '/maya-hunt/maya.jpg',
  '/maya-hunt/sobre.jpg',
  '/maya-hunt/sobre2.jpg',
  '/maya-hunt/sobre3.jpg',
  '/maya-hunt/OIMA.png',
  '/maya-hunt/OIMA-192.png',
  '/maya-hunt/OIMA-512.png',
  '/maya-hunt/mails dance.mp3',
  '/maya-hunt/silbato.mp3',
  '/maya-hunt/silbato2.mp3',
  '/maya-hunt/silbato3.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});