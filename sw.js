const CACHE_NAME = 'decision-buddy-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  '/index.tsx',
  '/App.tsx',
  '/data.ts',
  '/types.ts',
  '/services/geminiService.ts',
  '/components/BoutiqueModal.tsx',
  '/components/ChatPage.tsx',
  '/components/CreatePollModal.tsx',
  '/components/CrewPage.tsx',
  '/components/Dashboard.tsx',
  '/components/GenerateAvatarModal.tsx',
  '/components/LogDecisionModal.tsx',
  '/components/VibeCheckModal.tsx',
  '/vite.svg'
];

// Install event: open cache and add assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(URLS_TO_CACHE);
      })
  );
});

// Activate event: clean up old caches
self.addEventListener('activate', (event) => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Fetch event: serve from cache, fall back to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        // Not in cache - fetch from network
        return fetch(event.request);
      }
    )
  );
});
