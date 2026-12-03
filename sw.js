// Service Worker: speichert nur die App-Dateien für den Offline-Start.
// Es wird kein Ton und keine Messung gespeichert oder versendet.
const CACHE = 'soundcheck-v3';
const FILES = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/icon-monochrome-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon-48.png',
  './icons/scale/20.png',
  './icons/scale/30.png',
  './icons/scale/40.png',
  './icons/scale/50.png',
  './icons/scale/60.png',
  './icons/scale/70.png',
  './icons/scale/80.png',
  './icons/scale/90.png',
  './icons/scale/100.png',
  './icons/scale/110.png',
  './icons/scale/120.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Erst Netz (damit Updates sofort ankommen), offline aus dem Speicher
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        // Nur fehlerfreie Antworten speichern, damit z. B. ein 404 die gespeicherte App nicht überschreibt
        if (!res.ok) return caches.match(e.request, { ignoreSearch: true }).then(r => r || res);
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
