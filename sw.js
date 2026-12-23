const C='filme-v320';
self.addEventListener('install',e=>{e.waitUntil(
 caches.open(C).then(c=>c.addAll(['.','index.html','manifest.json','icon.svg','filme-kopf.svg','icon-192.png','icon-512.png']))
  .then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(
 caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k))))
  .then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const url=new URL(e.request.url);
 // OAuth-Code und Deep-Link-Parameter nie als eigene Cache-Eintraege speichern.
 const cachebar=!url.search;
 e.respondWith(Promise.race([
   fetch(e.request),
   new Promise((_,rej)=>setTimeout(()=>rej(new Error('frist')),8000))
  ]).then(r=>{
   if(cachebar&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}
   return r;
  }).catch(async()=>{
   const treffer=await caches.match(e.request,{ignoreSearch:true});
   if(treffer)return treffer;
   if(e.request.mode==='navigate')return caches.match('index.html');
   throw new Error('offline');
  }));
});
