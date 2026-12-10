<<<<<<< HEAD
var V = 'okey-20261211-0013';
=======
var V = 'okey-20261211-0012';
>>>>>>> e259766 (Gizli Kelime: ipucu anlamları yarım kalmasın (kesik sözlük tanımları tamamlandı))
var FILES = ['./', 'index.html', 'style.css', 'engine.js', 'ai.js', 'engine101.js', 'ai101.js', 'table.js', 'net.js', 'i18n.js', 'app.js', 'game.js', 'online.js', 'manifest.webmanifest', 'icons/icon.svg', 'fonts/great-vibes-latin-400-normal.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(V).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V && k.indexOf('okey-') === 0; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(function (res) { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); return res; }).catch(function () { return caches.match(r, { ignoreSearch: true }); }));
});
