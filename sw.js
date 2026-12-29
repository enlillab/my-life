const V='life-18',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','pdf.min.js','pdf.worker.min.js','jszip.min.js'];
const fresh=u=>fetch(u,{cache:'no-cache'});
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(async f=>{const r=await fresh(f);if(!r.ok)throw f;await c.put(new URL(f,registration.scope).href,r)}))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
/* the page itself: newest from the network, or the saved copy if that takes too long */
const page=async e=>{const c=await caches.open(V),k=registration.scope,net=fresh(k).then(async r=>{if(!r.ok)throw 0;await c.put(k,r.clone());return r});const hit=await c.match(k);if(!hit)return net;e.waitUntil(net.catch(()=>{}));return Promise.race([net.catch(()=>hit),new Promise(y=>setTimeout(()=>y(hit),3000))])};
addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(registration.scope))return;
 if(q.mode==='navigate')return e.respondWith(page(e));
 e.respondWith(caches.open(V).then(async c=>await c.match(q,{ignoreSearch:true})||fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r})))});
