const CACHE='mon-carnet-v16'; // Changé en v16
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];

self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));

self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mon-carnet-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  
  // Stratégie : Réseau d'abord pour le HTML (pour avoir les mises à jour)
  if(e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('./index.html')));
  } else {
    // Cache d'abord pour les images et assets
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
  }
});