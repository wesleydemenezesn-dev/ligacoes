// Busca a versão nova na internet; sem internet, usa a última guardada.
const G='ligacoes', BASE=['./','manifest.webmanifest','icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(G).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r=>{ if(!r.ok) throw r; const c=r.clone(); e.waitUntil(caches.open(G).then(g=>g.put(e.request,c))); return r; })
    .catch(async r=>(await caches.match(e.request,{ignoreSearch:true}))||(r instanceof Response?r:Response.error()))); });
