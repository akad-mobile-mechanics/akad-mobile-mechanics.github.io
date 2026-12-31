/* Service Worker — AKAD Mobile Mechanics Web Push (VAPID Nativo) */
self.addEventListener('push', (event) => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (_) {
    data = { title: 'AKAD Mobile Mechanics', body: event.data ? event.data.text() : 'New update from AKAD Mobile Mechanics.' };
  }

  const title = String(data.title || 'AKAD Mobile Mechanics').slice(0, 120);
  const options = {
    body: String(data.body || 'Check our live availability and oil change loyalty rewards.').slice(0, 260),
    tag: 'akad-push-alert',
    renotify: true,
    data: { url: typeof data.url === 'string' && data.url.startsWith('https://') ? data.url : 'https://www.akad.repair/' }
  };

  if (typeof data.image === 'string' && data.image.startsWith('https://')) {
    options.image = data.image;
  }

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification && event.notification.data && event.notification.data.url) || 'https://www.akad.repair/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windowClients) => {
      for (const client of windowClients) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
