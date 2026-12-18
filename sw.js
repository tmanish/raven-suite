/* Raven Suite — Offline-First Service Worker (GPL-3.0)
   Caches the static app shells and pinned public CDN libraries/fonts so the
   entire suite works offline after the first visit. User documents are never
   transmitted over the network and never enter this cache. */

const CACHE_NAME = 'raven-suite-v2';
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './raven-write.html',
  './raven-pdf.html',
  './raven-sheets.html',
  './raven-slides.html',
  './raven-email.html',
  './raven-figgy.html',
];

const CDN_HOSTS = new Set([
  'cdnjs.cloudflare.com',
  'cdn.jsdelivr.net',
  'tessdata.projectnaptha.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
]);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Immutable pinned CDN scripts & web fonts: cache-first
  if (CDN_HOSTS.has(url.hostname)) {
    event.respondWith(
      caches.match(req).then(cached => {
        if (cached) return cached;
        return fetch(req).then(res => {
          if (res && (res.ok || res.type === 'opaque')) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Same-origin app HTML/manifest assets: stale-while-revalidate for instant offline startup
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then(cached => {
        const net = fetch(req).then(res => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
  }
});
