const C='batt-v1', F=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET') return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone(); if(r.ok) caches.open(C).then(c=>c.put(e.request,k)); return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}))); });
