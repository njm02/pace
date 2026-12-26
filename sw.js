// Lets Pace open without signal. The newest version is used whenever the phone is online.
// Saved runs are not stored here, so nothing in this file can touch them.
const CACHE = 'pace-files';
const FILES = ['./', 'core.js', 'app.js', 'screens.js', 'opening.js', 'assets/figtree.woff2', 'assets/logo.png', 'assets/valley.jpg', 'assets/glass-home.jpg', 'assets/glass-done.jpg', 'assets/glass-log.jpg', 'assets/glass-day.jpg', 'assets/glass-list.jpg'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const code = e.request.mode === 'navigate' || url.pathname.endsWith('.js');
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), kept = await cache.match(key);
    const fresh = fetch(e.request, code ? { cache: 'no-cache' } : {}).then((r) => { if (r.ok) cache.put(key, r.clone()); return r; });
    if (!kept) return fresh;
    fresh.catch(() => {});
    if (!code) return kept;
    // all code files wait equally: fresh if it arrives in time, otherwise the saved copy
    return Promise.race([fresh.catch(() => kept), new Promise((r) => setTimeout(() => r(kept), 2500))]);
  })());
});
