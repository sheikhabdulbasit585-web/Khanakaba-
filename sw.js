const CORE_CACHE = 'khana-kaba-core-v2';
const QURAN_OFFLINE_CACHE = 'khana-kaba-quran-offline-v2';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CORE_CACHE).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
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
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clientsClaim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Handle Quran text, audio recitations, and API requests with Cache-First / Stale-While-Revalidate for offline access
  if (
    url.pathname.includes('/api/quran') ||
    url.hostname.includes('alquran.cloud') ||
    url.hostname.includes('everyayah.com') ||
    url.hostname.includes('qurancdn.com') ||
    url.pathname.endsWith('.mp3') ||
    url.pathname.endsWith('.json')
  ) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          // Return cached version immediately, fetch update in background
          fetch(event.request).then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(QURAN_OFFLINE_CACHE).then((cache) => {
                cache.put(event.request, networkResponse);
              });
            }
          }).catch(() => {});
          return cachedResponse;
        }

        return fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(QURAN_OFFLINE_CACHE).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return networkResponse;
        }).catch(() => {
          // Fallback if offline and not in cache
          return caches.match('/index.html');
        });
      })
    );
    return;
  }

  // Standard Cache-First strategy for static assets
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
      }).catch(() => {
        return caches.match('/index.html');
      });
    })
  );
});

// Listen for explicit offline download messages from app client
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CACHE_QURAN_CHAPTER') {
    const chapterUrl = event.data.url;
    if (chapterUrl) {
      caches.open(QURAN_OFFLINE_CACHE).then((cache) => {
        fetch(chapterUrl).then((response) => {
          if (response && response.status === 200) {
            cache.put(chapterUrl, response);
            event.ports[0].postMessage({ success: true, url: chapterUrl });
          }
        }).catch(() => {
          event.ports[0].postMessage({ success: false, url: chapterUrl });
        });
      });
    }
  }
});
