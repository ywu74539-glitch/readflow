const CACHE='readflow-shell-v10';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg','./dictionary-v6.json','./translation-v9.json','./study-v10.json','./vendor/jszip.min.js','./vendor/epub.min.js','./books/doctor-dolittle.epub','./books/peter-rabbit.epub','./books/velveteen-rabbit.epub','./books/wizard-of-oz.epub','./books/black-beauty.epub'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys()){if(k.startsWith('readflow-shell-')&&k!==CACHE)await caches.delete(k)}await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(u.origin!==location.origin||e.request.method!=='GET')return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);
  if(e.request.mode==='navigate'){try{const res=await fetch(e.request);if(res.ok)await c.put(e.request,res.clone());return res}catch{return await c.match(e.request)||await c.match('./index.html')||Response.error()}}
  const cached=await c.match(e.request);if(cached)return cached;
  try{const res=await fetch(e.request);if(res.ok)await c.put(e.request,res.clone());return res}catch{return Response.error()}
 })());
});
