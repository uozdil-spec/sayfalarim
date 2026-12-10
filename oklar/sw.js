// Önce ağ, olmazsa önbellek: güncellemeler hemen gelir, internet yokken de oyun açılır.
<<<<<<< HEAD
const C='oklar-20261211-0013';
=======
const C='oklar-20261211-0012';
>>>>>>> e259766 (Gizli Kelime: ipucu anlamları yarım kalmasın (kesik sözlük tanımları tamamlandı))
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.indexOf('oklar-')===0).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
