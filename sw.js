const NAME = 'sound-hunter-v1';
const FILES = ['./', 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Online: fetch the newest version and save it. Offline: use the saved copy.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(NAME).then(async c => {
    try {
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    } catch (err) {
      const saved = await c.match(e.request, { ignoreSearch: true });
      if (saved) return saved;
      throw err;
    }
  }));
});
