const V='att-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','./index.html'])).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(V);const nav=r.mode==='navigate';const hit=await c.match(r,{ignoreSearch:nav});
const net=fetch(r).then(res=>{if(res&&res.ok)c.put(nav?new Request(r.url.split('?')[0]):r,res.clone());return res}).catch(()=>null);
if(hit){e.waitUntil(net);return hit}
const res=await net;return res||new Response('offline',{status:503})})())});
