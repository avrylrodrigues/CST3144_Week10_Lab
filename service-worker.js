var cacheName = "petstore-v1";
var cacheFiles = [
    "index.html",
    "prodct.js",
    "petstore.webmanifest",
    "images/cat-bed.png",
    "images/cat-bowl.png",
    "images/cat-collar.png",
    "images/cat-food.png",
    "images/cat-leash.png",
    "images/icon-store-512.png",
];

self.addEventListener('install', (e) => {
    console.log('[Service Worker] Install');
    e.waitUntil(
        caches.open(cacheName).then((cache) => {
            console.log('[Service Worker] Caching all the files');
            return cache.addAll(cacheFiles);
        })
    );
});

self.addEventListener('fetch', function(e) {
    e.respondWith(
        caches.match(e.request).then(function (r) {
            return r || fetch(e.request).then(function (response){
                return caches.open(cacheName).then(function (cache) {
                    cache.put(e.request, response.close());
                    return response;
                });
            });
        })
    );
});
