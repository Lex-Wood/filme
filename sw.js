const C='filme-v605';
const DATEIEN=['index.html','manifest.json','icon.svg','filme-kopf.svg'];
self.addEventListener('install',e=>{e.waitUntil(
 caches.open(C).then(c=>c.addAll(DATEIEN))
  .then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(
 caches.keys().then(keys=>Promise.all(keys
   .filter(k=>k.startsWith('filme-v')&&k!==C)
   .map(k=>caches.delete(k))))
  .then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const url=new URL(e.request.url);
 // OAuth-Code und Deep-Link-Parameter nie als eigene Cache-Eintraege speichern.
 const cachebar=!url.search;
 const name=url.pathname.endsWith('/')||url.pathname.endsWith('/index.html')
  ?'index.html':url.pathname.split('/').pop();
 const bekannt=DATEIEN.includes(name);
 const netz=fetch(e.request);
 if(cachebar&&bekannt)e.waitUntil(netz.then(r=>{
   if(r&&r.status===200){const cp=r.clone();
    return caches.open(C).then(c=>c.put(name,cp))}
  }).catch(()=>{}));
 e.respondWith(Promise.race([
   netz,
   new Promise((_,rej)=>setTimeout(()=>rej(new Error('frist')),8000))
  ]).then(r=>r).catch(async()=>{
   const treffer=bekannt?await caches.match(name):await caches.match(e.request,{ignoreSearch:true});
   if(treffer)return treffer;
   if(e.request.mode==='navigate')return caches.match('index.html');
   throw new Error('offline');
  }));
});
