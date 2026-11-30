// Offline support: app files network-first (3s timeout, falls back to cache),
// Firebase SDK + fonts cache-first (URLs are versioned). Firestore traffic is not touched.
const CACHE='jod-v3';
const SHELL=['./','index.html','app.css','app.js','db.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
const SDK=['firebase-app.js','firebase-auth.js','firebase-firestore.js'].map(f=>'https://www.gstatic.com/firebasejs/11.0.2/'+f);

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL).then(()=>Promise.all(SDK.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

const timeout=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))]);

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  const same=url.origin===self.location.origin;
  const cdn=url.href.startsWith('https://www.gstatic.com/firebasejs/')||url.host==='fonts.googleapis.com'||url.host==='fonts.gstatic.com';
  if(!same&&!cdn)return;
  if(cdn){
    e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));return res})));
    return;
  }
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const net=fetch(req).then(res=>{if(res.ok)c.put(req.mode==='navigate'?'./':req,res.clone());return res});
    try{return await timeout(net,3000)}
    catch(err){
      const hit=await c.match(req.mode==='navigate'?'./':req,{ignoreSearch:true});
      return hit||net;
    }
  })());
});
