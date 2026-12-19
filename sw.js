// Offline cache. Whenever any file changes, bump V here and every ?v= in index.html to the same number:
// the new page then never runs with scripts from the old cache.
const V = 6, VERSION = 'hungrybobo-v' + V;
const FILES = ['./', './index.html', `./js/game.js?v=${V}`, `./fonts/Alexandria-arabic.woff2?v=${V}`, `./fonts/Alexandria-latin.woff2?v=${V}`,
  './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('hungrybobo-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // The page itself: network first so updates arrive; offline, on a server error or after 2.5 s of slow network use the cached copy.
  if (req.mode === 'navigate' && /\/(index\.html)?$/.test(url.pathname)) {
    const cached = () => caches.match('./index.html').then(r => r || caches.match('./'));
    const net = fetch(req.url, { cache: 'no-cache' }).then(r => { if (!r.ok) throw r.status; const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return r; });
    const late = new Promise(r => setTimeout(r, 2500)).then(cached).then(r => r || net);
    e.respondWith(Promise.race([net, late]).catch(cached));
    return;
  }

  // Everything else (startup images included): cache first, stored on first use.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  })));
});
