// Cache only static files under this installation; never cache grade traffic.
const root=self.registration.scope,version='studio-v4-v5-blueprint'+root,files=['./','index.html','manifest.json','icon.png'].map(x=>new URL(x,root).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files))));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.includes(e.request.url))return;
 e.respondWith((async()=>{
  const cache=await caches.open(version);
  try{const response=await fetch(e.request);if(response.ok)await cache.put(e.request,response.clone());return response}
  catch(err){const saved=await cache.match(e.request);if(saved)return saved;throw err}
 })())
});
