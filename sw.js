self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('prayer-cache').then(cache =>
      cache.addAll([
        '/',
        '/index.html',
        '/projector.html',
        '/style.css',
        '/app.js',
        '/data.js'
      ])
    )
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});