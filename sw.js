// Pocket Arcade service worker: installable + playable offline.
// Only touches its own caches, so other games on the same site keep theirs.
const CACHE = 'pocket-arcade-v12';
const FILES = ['./', './index.html', './auction.html', './rust.html', './hook.html', './dig.html', './goalie.html', './timber.html', './critters.html', './planet.html', './coin.html', './sunset.html', './spellstorm.html', './manifest.webmanifest', './icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('pocket-arcade-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first (updates show up right away), cache when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
