// Primero la red; si no hay señal, la última copia guardada
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open("reyes-v1").then(k=>k.put(u.pathname,c))}return r}).catch(()=>caches.match(u.pathname)))});
