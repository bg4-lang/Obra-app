self.addEventListener("install", event => {
  event.waitUntil(
    caches.open("codara-cache").then(cache => {
      return cache.addAll([
        "index.html"
      ]);
    })
  );
});