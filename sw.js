const C='ki-life-v3';
const CORE=['./','index.html','manifest.webmanifest','routine.json','icon-180.png','icon-192.png','icon-512.png','fonts/instrument-serif.woff2','fonts/instrument-serif-italic.woff2','fonts/figtree.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // network first (so updates show up), cache as offline fallback
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();if(r.ok||r.type==='opaque')caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
});
