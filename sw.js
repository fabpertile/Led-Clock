// Retire the previous service worker and its cache.
// iOS 9.3 Safari does not support service workers.
self.addEventListener("install", function (event) {
  self.skipWaiting();
});
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf("red-led-clock") === 0) return caches.delete(key);
      }));
    }).then(function () {
      return self.registration.unregister();
    })
  );
});