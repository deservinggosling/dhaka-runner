const CACHE = 'dhaka-runner-v5';
const ASSETS = [
  './', './index.html', './manifest.json', './icon.svg',
  './sfx/crash_rickshaw_1.mp3', './sfx/crash_rickshaw_2.mp3',
  './sfx/crash_barrier_1.mp3', './sfx/crash_crate_1.mp3',
  './sfx/crash_crow_1.mp3', './sfx/crash_banner_1.mp3',
  './sfx/shield_save_1.mp3', './sfx/cha_boost_1.mp3',
  './sfx/smash_1.mp3', './sfx/jump_1.mp3'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
      if (res && res.status === 200 && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
