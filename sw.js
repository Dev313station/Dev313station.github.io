/* Dev313station service worker — offline shell for the static page. */
var CACHE_NAME = 'dev313station-v3';
var ASSETS = [
  '/',
  'index.html',
  '404.html',
  'styles.css',
  'classic.css',
  'i18n.js',
  'site.js',
  'classic.js',
  'favicon.svg',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'og-image.png',
  'assets/qr-home.png',
  'assets/fonts/HubotSans-Regular.woff2',
  'assets/fonts/HubotSans-Italic.woff2',
  'assets/fonts/HubotSans-SemiBold.woff2',
  'assets/fonts/HubotSans-Bold.woff2',
  'assets/fonts/PTMono-Regular.woff2',
  'assets/fonts/NotoSansArabic-Regular.ttf',
  'assets/fonts/NotoSansArabic-Bold.ttf',
  'assets/fonts/notebook/Caveat-400-latin.woff2',
  'assets/fonts/notebook/Kalam-400-latin.woff2',
  'assets/fonts/notebook/Kalam-700-latin.woff2',
  'assets/fonts/notebook/Marhey-400-arabic.woff2',
  'assets/fonts/notebook/Marhey-400-latin.woff2',
  'assets/fonts/notebook/Katibeh-400-arabic.woff2',
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(function (cache) {
        return cache.addAll(ASSETS);
      })
      .then(function () {
        return self.skipWaiting();
      }),
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys
            .filter(function (key) {
              return key !== CACHE_NAME;
            })
            .map(function (key) {
              return caches.delete(key);
            }),
        );
      })
      .then(function () {
        return self.clients.claim();
      }),
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      });
    }),
  );
});
