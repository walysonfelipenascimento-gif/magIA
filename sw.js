const CACHE="magia-shell-v19";
const CORE=["/","/index.html","/styles.css","/app.js","/manifest.webmanifest","/assets/icon.svg"];

self.addEventListener("install",event=>{
  event.waitUntil(
    caches.open(CACHE)
      .then(cache=>cache.addAll(CORE))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener("activate",event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET"||new URL(event.request.url).origin!==location.origin)return;
  const url=new URL(event.request.url);
  const refreshFirst=url.pathname==="/"||url.pathname==="/index.html"||url.pathname==="/app.js"||url.pathname==="/styles.css";
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    if(refreshFirst){
      try{
        const response=await fetch(event.request,{cache:"no-store"});
        if(response&&response.ok)await cache.put(event.request,response.clone());
        return response;
      }catch(error){
        return (await cache.match(event.request))||(await cache.match("/index.html"));
      }
    }
    const cached=await cache.match(event.request);
    if(cached)return cached;
    try{
      const response=await fetch(event.request);
      if(response&&response.ok)await cache.put(event.request,response.clone());
      return response;
    }catch(error){
      return (await cache.match("/index.html"));
    }
  })());
});