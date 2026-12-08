const CACHE_NAME = 'karangasem-pay-v2';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});

// Menangani Notifikasi Push dari Server
self.addEventListener('push', (event) => {
  let data = {
    title: 'Karangasem Payment',
    body: 'Ada pemberitahuan baru untuk akun Anda.',
    url: 'https://karangasempay.blogspot.com/?m=1'
  };

  if (event.data) {
    try {
      data = Object.assign(data, event.data.json());
    } catch (e) {
      data.body = event.data.text();
    }
  }

  const options = {
    body: data.body,
    icon: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikuooqYWFKtG_fsYBwX2R_jiyQg4wIM2m24qg-zfD0T76Zgf0-ZMvzzHMpVoNNjtbq3BV69kRg80v96h6qheV0NQuf-jRSzT7BbPa5PNfwMxWgPi3O1rYOiTSs605xbzIFWRwd-rwxsxAVzBfdRyLRHR31refN9DpxMeH09DLD5pMAYRJBdFmEV2I1Zzk/s192/1796509813099-500kb.png',
    badge: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikuooqYWFKtG_fsYBwX2R_jiyQg4wIM2m24qg-zfD0T76Zgf0-ZMvzzHMpVoNNjtbq3BV69kRg80v96h6qheV0NQuf-jRSzT7BbPa5PNfwMxWgPi3O1rYOiTSs605xbzIFWRwd-rwxsxAVzBfdRyLRHR31refN9DpxMeH09DLD5pMAYRJBdFmEV2I1Zzk/s192/1796509813099-500kb.png',
    vibrate: [200, 100, 200],
    data: { url: data.url }
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

// Membuka aplikasi saat notifikasi diklik
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || 'https://karangasempay.blogspot.com/?m=1';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes('karangasempay.blogspot.com') && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
