// Service Worker Petit Nuage — prêt pour les notifications Push (FCM / Web Push)
self.addEventListener('install', event => {
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(self.clients.claim());
});

// Réception d'une notification Push (même écran verrouillé / appli fermée)
self.addEventListener('push', event => {
    let data = { title: 'Petit Nuage', body: 'Nouvelle mise à jour de votre partenaire.' };
    try {
        if (event.data) data = { ...data, ...event.data.json() };
    } catch {
        if (event.data) data.body = event.data.text();
    }
    event.waitUntil(
        self.registration.showNotification(data.title || 'Petit Nuage', {
            body: data.body || 'Nouvelle entrée enregistrée.',
            icon: 'https://placehold.co/192x192/F5E9C6/1C2430?text=PN',
            badge: 'https://placehold.co/192x192/F5E9C6/1C2430?text=PN',
            tag: 'petit-nuage-sync',
            data: { url: './index.html' }
        })
    );
});

// Ouvre l'appli au clic sur la notification
self.addEventListener('notificationclick', event => {
    event.notification.close();
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
            for (const client of clients) {
                if ('focus' in client) return client.focus();
            }
            return self.clients.openWindow('./index.html');
        })
    );
});
