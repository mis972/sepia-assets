// PN Studio install wrapper — service worker v1.0 · 2026-12-18
// Only makes the page installable. Caches nothing: the app always loads live from Apps Script.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* pass-through: network only */ });
