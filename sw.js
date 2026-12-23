// Toont meteen de bewaarde versie en haalt op de achtergrond een nieuwere op.
const APP='app-v1', EXTRA='extra-v1';
const FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];

self.addEventListener('install',e=>e.waitUntil((async()=>{
  await (await caches.open(APP)).addAll(FILES);
  try{ // lettertype ook offline; zonder lukt het ook
    const html=await (await caches.match('./')).text(), url=html.match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/)[0];
    const x=await caches.open(EXTRA), r=await fetch(url), css=await r.clone().text();
    await x.put(url,r);
    await x.addAll([...new Set(css.match(/https:\/\/fonts\.gstatic\.com[^)]+/g))]);
  }catch{}
  self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==APP&&k!==EXTRA)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const own=new URL(e.request.url).origin===location.origin;
  e.respondWith((async()=>{
    const c=await caches.open(own?APP:EXTRA), key=e.request.mode==='navigate'?'./':e.request, hit=await c.match(key);
    const net=fetch(e.request).then(async r=>{if(r.ok||r.type==='opaque')await c.put(key,r.clone());return r});
    if(!hit)return net;
    if(own)e.waitUntil(net.catch(()=>{})); else net.catch(()=>{});
    return hit;
  })());
});
