// Service worker for the Buddies and Bites Admin app.
// Job: make the app installable (Add to Home Screen) and stay out of the way.
// v2: it now ignores every request that is not a plain GET for this site's own files,
//     so live database traffic (Firebase/Firestore) and banner/menu updates are never touched.

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  let sameOrigin = false;
  try { sameOrigin = new URL(req.url).origin === self.location.origin; } catch (e) {}
  // Anything else (Firebase, fonts, POSTs, streaming) goes straight to the network, untouched.
  if (req.method !== 'GET' || !sameOrigin) return;
  // Our own files: always fetch fresh from the network (nothing is cached).
  event.respondWith(fetch(req));
});

// Placeholder for future real push notifications (needs a backend to trigger it).
self.addEventListener('push', (event) => {
  let data = { title: 'Buddies and Bites', body: 'You have a new update.' };
  try { data = event.data ? event.data.json() : data; } catch (e) {}
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: 'icon-192.png',
      badge: 'icon-192.png'
    })
  );
});
