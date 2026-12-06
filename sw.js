const CACHE_NAME = 'ntt-store-offline-v2';


self.addEventListener('install', function (event) {
  // Kích hoạt bản cập nhật mới ngay lập tức không chờ đóng app
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  // Xóa cache phiên bản cũ và tiếp quản quyền điều khiển ngay
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;

  // Luôn ưu tiên tải bản mới nhất từ mạng (bỏ qua cache trình duyệt), chỉ dùng cache khi mất mạng
  event.respondWith(
    fetch(event.request, { cache: 'no-store' })
      .then(function (networkResponse) {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, copy);
          });
        }
        return networkResponse;
      })
      .catch(function () {
        return caches.match(event.request);
      })
  );
});
