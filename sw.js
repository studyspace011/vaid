const C="vaid-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||r.headers.has("range")||/\.pdf$/i.test(u.pathname))return;
  if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  const net=fetch(r).then(async res=>{if(res.ok){const c=await caches.open(C);await c.put(r,res.clone())}return res});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(r).then(hit=>hit||net));
});
