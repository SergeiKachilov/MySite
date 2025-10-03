const staticCacheName = "site-static-v1.1"
const assets = [
    ".",
    "index.html",
    "images/Calculator_icon.svg.png",
    "styles.css",
    "icons/icon_192.png",
    "icons/apple-touch-icon_180.png",
    "app.js"
]

self.addEventListener("install", evt => {
    evt.waitUntil(
        caches.open(staticCacheName).then((cache) => {
            console.log("Кэширование ресурсов")
            cache.addAll(assets)
        })
    )
})

self.addEventListener("activate", evt => {
    evt.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(keys
                .filter(key => key !== staticCacheName)
                .map(key => caches.delete(key))
            );
        })
    )
})

self.addEventListener("fetch", evt => {
    evt.respondWith(
        caches.match(evt.request).then(cacheRes => {
            return cacheRes || fetch(evt.request)
        })
    )
})