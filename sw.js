// Keeps the whole app on the phone, so it opens instantly, with or without signal.
// A new version downloads quietly in the background and is used the next time the app opens.
// Saved runs are not stored here, so nothing in this file can touch them.
const CACHE = 'pace-e735e4d212';
const FILES = ["./", "core.js", "screens.js", "opening.js", "app.js", "manifest.webmanifest", "assets/figtree.woff2", "assets/glass-day.jpg", "assets/glass-done.jpg", "assets/glass-home.jpg", "assets/glass-list.jpg", "assets/glass-log.jpg", "assets/logo.png", "assets/valley.jpg"];
self.addEventListener('install', (e) => e.waitUntil(
  caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())
));
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((all) => Promise.all(all.filter((n) => n.startsWith('pace-') && n !== CACHE).map((n) => caches.delete(n)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(CACHE).then((c) => c.match(key)).then((kept) => kept || fetch(e.request)));
});
