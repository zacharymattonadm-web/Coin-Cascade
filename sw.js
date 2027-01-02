// Pocket Arcade service worker: installable + playable offline.
// Only touches its own caches, so other games on the same site keep theirs.
const CACHE = 'pocket-arcade-v44';
const FILES = ['./', './index.html', './raptor.html', './glitch.html', './avalanche.html', './siege.html', './doodoo.html', './heist.html', './flush.html', './auction.html', './rust.html', './hook.html', './dig.html', './goalie.html', './timber.html', './critters.html', './planet.html', './coin.html', './sunset.html', './sniper.html', './spellstorm.html', './manifest.webmanifest', './icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('pocket-arcade-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first (updates show up right away), cache when offline.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const own = new URL(e.request.url).origin === location.origin;
  // no-cache: always ask the site if there is a newer file, so updates show right away
  e.respondWith((own ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request)).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
});
