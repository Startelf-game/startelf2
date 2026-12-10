'use strict';
const CACHE='startelf2-v0.8.12';
const ASSETS=[
 './','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',
 './blue-theme.css?v=0.8.12','./blue-layout.js?v=0.8.12','./screen-fit.js?v=0.8.12','./manager-shop.js?v=0.8.12','./assets/blue-stadium.webp',
 './player-portraits.js','./assets/player-portraits-youth.webp','./assets/player-portraits-senior.webp',
];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(path=>new Request(path,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('startelf2-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate'){
   e.respondWith(fetch(e.request,{cache:"no-cache"}).catch(async()=>{
     const cache=await caches.open(CACHE);
     return cache.match('./index.html');
   }));
   return;
 }
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
