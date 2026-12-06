/* Vermögenscockpit Service Worker. Bei jeder Code-Änderung VERSION erhöhen. */
const VERSION="vc-17";
const CORE=["./","index.html","app.js","meta.js","produktkorb.js","wissen.js","firmen2.js","firmen3.js","idx.json","heat.json","manifest.webmanifest","icons/icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
 const req=e.request.mode==="navigate"?e.request:new Request(e.request,{cache:"no-store"});
 e.respondWith(fetch(req).then(r=>{if(r.ok){const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match("index.html"))))});
