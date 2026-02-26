const CACHE_NAME = 'habit-tracker-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// تثبيت وحفظ الملفات في الكاش
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
  );
});

// التعامل مع الطلبات لضمان العمل بدون إنترنت
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});