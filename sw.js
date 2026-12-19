// PROJECT TAGDEED - Resilient Service Worker v3 (Network-First Navigation + Safe Asset Fallbacks)
const CORE_CACHE = 'khana-kaba-core-v3';
const QURAN_OFFLINE_CACHE = 'khana-kaba-quran-offline-v3';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('[SW] Cache prefetch error:', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CORE_CACHE && cache !== QURAN_OFFLINE_CACHE) {
            console.log('[SW] Purging outdated cache:', cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clientsClaim();
});

self.addEventListener('fetch', (event) => {
  // Only handle GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Bypass API routes and non-HTTP protocols
  if (!url.protocol.startsWith('http') || url.pathname.startsWith('/api/')) {
    return;
  }

  // 1. Navigation requests (HTML pages): NETWORK FIRST
  // This completely eliminates white screen issues caused by cached HTML referencing outdated JS chunks.
  if (event.request.mode === 'navigate' || event.request.destination === 'document') {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CORE_CACHE).then((cache) => cache.put(event.request, copy));
          }
          return networkResponse;
        })
        .catch(() => {
          // Only when completely offline, fall back to cached index.html
          return caches.match('/index.html').then((cached) => {
            return cached || caches.match('/');
          });
        })
    );
    return;
  }

  // 2. Quran text, recitations, and offline data
  if (
    url.hostname.includes('alquran.cloud') ||
    url.hostname.includes('everyayah.com') ||
    url.hostname.includes('qurancdn.com') ||
    url.pathname.endsWith('.mp3')
  ) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          fetch(event.request)
            .then((networkResponse) => {
              if (networkResponse && networkResponse.status === 200) {
                caches.open(QURAN_OFFLINE_CACHE).then((cache) => cache.put(event.request, networkResponse));
              }
            })
            .catch(() => {});
          return cachedResponse;
        }

        return fetch(event.request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              const copy = networkResponse.clone();
              caches.open(QURAN_OFFLINE_CACHE).then((cache) => cache.put(event.request, copy));
            }
            return networkResponse;
          })
          .catch((err) => {
            console.warn('[SW] Offline fetch fallback failed:', err);
            return new Response('', { status: 408, statusText: 'Offline' });
          });
      })
    );
    return;
  }

  // 3. Static scripts, CSS, and media: Cache with Network Fallback
  // NEVER fall back to index.html for JS/CSS! Doing so causes SyntaxError: Unexpected token '<'
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const responseClone = response.clone();
          caches.open(CORE_CACHE).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return response;
      });
    })
  );
});

// Explicit offline download messaging
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CACHE_QURAN_CHAPTER') {
    const chapterUrl = event.data.url;
    if (chapterUrl) {
      caches.open(QURAN_OFFLINE_CACHE).then((cache) => {
        fetch(chapterUrl)
          .then((response) => {
            if (response && response.status === 200) {
              cache.put(chapterUrl, response);
              if (event.ports && event.ports[0]) {
                event.ports[0].postMessage({ success: true, url: chapterUrl });
              }
            }
          })
          .catch(() => {
            if (event.ports && event.ports[0]) {
              event.ports[0].postMessage({ success: false, url: chapterUrl });
            }
          });
      });
    }
  } else if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
