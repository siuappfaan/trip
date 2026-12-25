const C='enroute-1.28.0';
const M='enroute-maps';
/* map files are kept between app versions so they work offline */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!['tiles.openfreemap.org','cdnjs.cloudflare.com','cdn.jsdelivr.net'].includes(u.hostname))return;
const fresh=u.hostname==='tiles.openfreemap.org'&&(u.pathname.startsWith('/styles/')||u.pathname==='/planet'),net=()=>fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(M).then(c=>c.put(e.request.url,cp))}return r}),old=()=>caches.open(M).then(c=>c.match(e.request.url));
e.respondWith(fresh?net().catch(old):old().then(h=>h&&!(h.type==='opaque'&&e.request.mode==='cors')?h:net()))});
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon3-192.png','tour-2.webp','tour-3.webp','tour-4.webp','tour-5.webp','icon3-512.png','icon3-maskable.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==M).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
