const C='batt-v3', F=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('batt-v')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// 공유받은 통화 글은 휴대폰 안에만 두고 서버로 보내지 않는다.
async function receive(req){
 let text='';
 try{
  const f=await req.formData(), parts=[f.get('title'),f.get('text')];
  for(const x of f.getAll('file')) if(x&&x.text) parts.push(x.name, await x.text());
  text=parts.filter(Boolean).join('\n');
 }catch(e){}
 await (await caches.open('batt-share')).put('shared-text',new Response(text));
 return Response.redirect('./?shared=1',303);
}
self.addEventListener('fetch',e=>{
 if(e.request.method==='POST'&&new URL(e.request.url).pathname.endsWith('/share')){e.respondWith(receive(e.request)); return}
 if(e.request.method!=='GET') return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone(); if(r.ok) caches.open(C).then(c=>c.put(e.request,k)); return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}))); });
