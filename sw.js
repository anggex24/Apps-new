const C='servis-v1';
const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
// ambil versi terbaru bila online, pakai cache bila offline
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));}
    return r;
  }).catch(()=>caches.match(e.request)));
});
