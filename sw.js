var CACHE_NAME = 'v12-garage-terminal-v1';
var urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon-180.png',
  './assets/icon-512.png'
];
self.addEventListener('install', function(event) {
  event.waitUntil(caches.open(CACHE_NAME).then(function(cache) { return cache.addAll(urlsToCache); }));
});
self.addEventListener('fetch', function(event) {
  event.respondWith(caches.match(event.request).then(function(response) { return response || fetch(event.request); }));
});
