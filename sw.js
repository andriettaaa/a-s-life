// Keeps A’s Life opening offline: the app itself and your photos are cached; sign-in and data always go to Supabase.
const VERSION = 'hangtag-v385';
const SHELL = ['./', './index.html', './config.js', './lang.js', './visual.js', './rd-visual.css', './lang/nl/shell.js', './lang/nl/closet.js', './lang/nl/kitchen.js', './lang/nl/care.js', './lang/nl/care2.js', './lang/nl/life.js', './lang/nl/finance.js', './lang/nl/home-social.js', './lang/nl/empty.js', './lang/nl/rotating.js', './lang/nl/settings.js', './lang/en/dutch.js', './known.js', './life.js', './demo.js', './life.css', './rd.css', './rd-admin-more.css', './rd-board.css', './rd-care.css', './rd-closet.css', './rd-home-social.css', './rd-kitchen.css', './rd-meal.css', './rd-plate.css', './rd-mind-admin-trips.css', './rd-money.css', './rd-nav.css', './rd-plan-inbox.css', './rd-shell.css', './rd-wishes.css', './rd-shell.js', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './logo-mark.png', './logo.png',
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.50.0/dist/umd/supabase.js'];

self.addEventListener('install', e => {
  // cache: 'reload' skips GitHub's 10-minute browser cache, so a new version really is new
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'hangtag-photos' && k !== 'hangtag-nav').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.includes('/storage/v1/object/public/photos/')) {
    // photo files never change once uploaded, so the cached copy is always right
    e.respondWith(caches.open('hangtag-photos').then(async c => {
      // keyed on the address only: an <img> asks without CORS, and such an (opaque) answer was never kept, so every photo
      // came from Supabase again on each visit and used most of the data allowance (24 Dec 2026). Fetched with CORS
      // here (the public bucket allows it), the answer can be kept and is served from the phone from then on.
      const key = url.origin + url.pathname, hit = await c.match(key);
      if (hit) return hit;
      try {
        const res = await fetch(key, { mode: 'cors', credentials: 'omit' });
        if (res.ok) c.put(key, res.clone());
        return res;
      } catch { return fetch(req); }
    }));
    return;
  }
  const shell = url.origin === location.origin || url.hostname === 'cdn.jsdelivr.net' || url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com');
  if (!shell) return;
  // show the cached app at once, fetch the newest version in the background for next time
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(req, { ignoreSearch: req.mode === 'navigate' });
    const net = fetch(req, { cache: 'no-cache' }).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
});

// notifications from the notify and spend functions; tapping one opens the page it is about
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'A’s Life', { body: d.body || '', tag: d.tag, icon: 'icon-192.png', badge: 'icon-192.png', data: { url: d.url || './' } }));
});
/* a tapped notification opens its own page. iPhone apps from the home screen often ignore navigate() and open the start
   page, so the page to open is also kept in a small cache: the app reads it when it starts or comes back, and an
   app that is already open gets a message */
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || './', self.registration.scope).href;
  e.waitUntil((async () => {
    try { const c = await caches.open('hangtag-nav'); await c.put('pending-open', new Response(JSON.stringify({ url, at: Date.now() }), { headers: { 'Content-Type': 'application/json' } })); } catch {}
    const ws = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const w = ws.find(c => c.url.startsWith(self.registration.scope));
    if (w) { w.postMessage({ type: 'open', url }); try { await w.focus(); } catch {} return; }
    try { await self.clients.openWindow(url); } catch {}
  })());
});
