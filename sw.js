/* نسخة من الصفحة والأيقونة على الموبايل، علشان تفتح حتى لو الموقع واقع */
const C='theka-3',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('theka-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  const key=r.mode==='navigate'?'./':r;
  e.respondWith(caches.open(C).then(async c=>{const old=await c.match(key),net=fetch(r).then(n=>{if(n.ok)c.put(key,n.clone());return n});
    if(old){e.waitUntil(net.catch(()=>{}));return old}return net}))});