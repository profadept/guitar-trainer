/* Fretboard Quiz v1.1 — scoped independently from Guitar Trainer. */
const CACHE='fretboard-quiz-v1.1';
const BASE=new URL(self.registration.scope);
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('fretboard-quiz-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;const exact=SHELL.find(s=>new URL(s).pathname===u.pathname);if(!exact)return;e.respondWith(fetch(e.request).then(async r=>{if(r.ok){try{await (await caches.open(CACHE)).put(exact,r.clone());}catch{}}return r;}).catch(async()=>await (await caches.open(CACHE)).match(exact)||new Response('Offline — open the quiz online once first.',{status:503})));});
