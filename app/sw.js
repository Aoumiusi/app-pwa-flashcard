// Service Worker Version 1.2
self.addEventListener("install", e => {
    e.waitUntil(
        self.skipWaiting().then(() => {
            // アップデートが利用可能であることをメインスレッドに通知
            self.clients.matchAll().then(clients => {
                clients.forEach(client => {
                    client.postMessage({
                        type: 'UPDATE_AVAILABLE',
                        version: '1.2'
                    });
                });
            });
        })
    );
});

self.addEventListener("activate", e => {
    e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", e => {
    e.respondWith(
        fetch(e.request).catch(() => 
            new Response("オフラインです", { status: 503 })
        )
    );
});