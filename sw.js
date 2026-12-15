// Ads off (2026-12-15, user request: no traffic yet). Remove old Monetag push worker.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(self.registration.unregister());
});
