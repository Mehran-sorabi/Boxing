const CACHE = 'solo-boxing-v3';
const FILES = [
  './', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './audio/ready.mp3', './audio/gloves_on.mp3', './audio/warmup.mp3',
  './audio/round_1.mp3', './audio/round_2.mp3', './audio/round_3.mp3',
  './audio/round_4.mp3', './audio/round_5.mp3', './audio/round_6.mp3',
  './audio/round_go.mp3', './audio/halfway.mp3', './audio/ten_sec.mp3',
  './audio/rest.mp3', './audio/cond.mp3', './audio/cooldown.mp3', './audio/done.mp3'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
