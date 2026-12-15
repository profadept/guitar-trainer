/* Guitar Trainer v7.3.7: cache only its own app shell; never touch practice data. */
const CACHE = 'guitar-trainer-v20-v737';
const SHELL = ['guitar_trainer.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(SHELL.slice(0,2));await Promise.allSettled(SHELL.slice(2).map(u=>c.add(u)));}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('guitar-trainer-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url), scope=new URL(self.registration.scope);
  if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
  const exact=SHELL.find(x=>new URL(x).pathname===u.pathname);
  const nav=e.request.mode==='navigate'&&(u.pathname===scope.pathname||exact===SHELL[0]);
  if(!exact&&!nav)return;
  e.respondWith(fetch(e.request).then(async r=>{
    if(r.ok){try{await caches.open(CACHE).then(c=>c.put(nav?SHELL[0]:exact,r.clone()));}catch(err){}}
    return r;
  }).catch(()=>caches.open(CACHE).then(c=>c.match(nav?SHELL[0]:exact)).then(r=>r||new Response('Offline — app shell unavailable',{status:503,headers:{'Content-Type':'text/plain'}}))));
});
