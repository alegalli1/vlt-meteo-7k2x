/* Service worker: caches only the app shell. API data is never stored. */
const VERSION = 'v1';
const CACHE = 'vlt-shell-' + VERSION;
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith('vlt-shell-') && key !== CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Live meteo data and any other third-party request: do not intercept, do not cache.
  if (url.origin !== self.location.origin) return;
  event.respondWith(shellResponse(req));
});

async function shellResponse(req) {
  const cache = await caches.open(CACHE);
  try {
    const fresh = await fetch(req, { cache: 'no-store' });
    if (fresh && fresh.ok) {
      cache.put(req, fresh.clone());
      return fresh;
    }
    throw new Error('bad status');
  } catch (err) {
    const cached = await cache.match(req) ||
      (req.mode === 'navigate' ? (await cache.match('./index.html') || await cache.match('./')) : null);
    if (cached) return cached;
    if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
      return new Response(
        '<!DOCTYPE html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline</title><body style="font-family:system-ui,sans-serif;padding:24px;line-height:1.4"><h1>Sei offline</h1><p>L’app non è ancora in cache, oppure la connessione manca. I dati meteo non vengono salvati e vanno scaricati freschi: riprova quando sei in rete.</p></body></html>',
        { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    }
    throw err;
  }
}
