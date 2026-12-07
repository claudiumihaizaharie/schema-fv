const CACHE="schema-fv-v53";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png","./pdf.min.js","./pdf.worker.min.js","./leaflet.js","./leaflet.css","./tesseract.min.js","./ocr-worker.min.js","./tesseract-core-simd-lstm.wasm.js","./ron.traineddata.gz"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const u=new URL(e.request.url);if(u.origin!==location.origin)return;
 if(e.request.mode==="navigate"||/\/(index\.html)?$/.test(u.pathname)){/* pagina: întâi rețeaua (versiune nouă), apoi memoria offline */
  e.respondWith(caches.open(CACHE).then(c=>{const to=new Promise(r=>setTimeout(()=>r(null),4000));
   const net=fetch(e.request,{cache:"no-cache"}).then(r=>{if(r&&r.ok){c.put("./index.html",r.clone())}return r}).catch(()=>null);
   return Promise.race([net,to]).then(r=>r||c.match("./index.html",{ignoreSearch:true}).then(h=>h||c.match("./")).then(h=>h||net))}));return}
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{
  const net=fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
  return hit||net})))});
