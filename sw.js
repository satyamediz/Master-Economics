const C="met-v4",A=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(new Request(u,{cache:"reload"})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C);try{const n=await Promise.race([fetch(r,{cache:"no-cache"}),new Promise((_,j)=>setTimeout(j,5000))]);if(n&&n.ok)e.waitUntil(c.put(r,n.clone()));return n}catch(_){return (await c.match(r,{ignoreSearch:true}))||(r.mode==="navigate"?await c.match("./index.html"):undefined)||Response.error()}})())});
