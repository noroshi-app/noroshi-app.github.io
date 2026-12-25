// 通知を表示する。届くのは合図だけで、文面はここで決める
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  e.waitUntil(self.registration.showNotification('Noroshi', {
    body: '今日の炎はどんな様子ですか？ 3問だけ教えてください。',
    icon: 'icon-192.png', tag: 'noroshi-daily', lang: 'ja',
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ws) =>
    ws.length ? ws[0].focus() : self.clients.openWindow('./')));
});
