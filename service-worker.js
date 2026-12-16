const CACHE_NAME = "noor-cache-v1";

const FILES_TO_CACHE = [
    "/noor-website/",
    "/noor-website/index.html",
    "/noor-website/style.css",
    "/noor-website/app.js",
    "/noor-website/manifest.json",
    "/noor-website/launchericon-192x192.png",
    "/noor-website/launchericon-512x512.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});