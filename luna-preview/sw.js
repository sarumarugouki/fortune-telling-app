const prefix = `luna:${self.registration.scope}:`;
const cacheName = prefix + "3.3.0";
const files=[
  "./",
  "index.html",
  "manifest.webmanifest",
  "luna-192.png",
  "luna-512.png",
  "../images/cards/major-00.png",
  "../images/cards/major-01.png",
  "../images/cards/major-02.png",
  "../images/cards/major-03.png",
  "../images/cards/major-04.png",
  "../images/cards/major-05.png",
  "../images/cards/major-06.png",
  "../images/cards/major-07.png",
  "../images/cards/major-08.png",
  "../images/cards/major-09.png",
  "../images/cards/major-10.png",
  "../images/cards/major-11.png",
  "../images/cards/major-12.png",
  "../images/cards/major-13.png",
  "../images/cards/major-14.png",
  "../images/cards/major-15.png",
  "../images/cards/major-16.png",
  "../images/cards/major-17.png",
  "../images/cards/major-18.png",
  "../images/cards/major-19.png",
  "../images/cards/major-20.png",
  "../images/cards/major-21.png",
  "../images/cards/minor-cups-01.png",
  "../images/cards/minor-cups-02.png",
  "../images/cards/minor-cups-03.png",
  "../images/cards/minor-cups-04.png",
  "../images/cards/minor-cups-05.png",
  "../images/cards/minor-cups-06.png",
  "../images/cards/minor-cups-07.png",
  "../images/cards/minor-cups-08.png",
  "../images/cards/minor-cups-09.png",
  "../images/cards/minor-cups-10.png",
  "../images/cards/minor-cups-11.png",
  "../images/cards/minor-cups-12.png",
  "../images/cards/minor-cups-13.png",
  "../images/cards/minor-cups-14.png",
  "../images/cards/minor-pentacles-01.png",
  "../images/cards/minor-pentacles-02.png",
  "../images/cards/minor-pentacles-03.png",
  "../images/cards/minor-pentacles-04.png",
  "../images/cards/minor-pentacles-05.png",
  "../images/cards/minor-pentacles-06.png",
  "../images/cards/minor-pentacles-07.png",
  "../images/cards/minor-pentacles-08.png",
  "../images/cards/minor-pentacles-09.png",
  "../images/cards/minor-pentacles-10.png",
  "../images/cards/minor-pentacles-11.png",
  "../images/cards/minor-pentacles-12.png",
  "../images/cards/minor-pentacles-13.png",
  "../images/cards/minor-pentacles-14.png",
  "../images/cards/minor-swords-01.png",
  "../images/cards/minor-swords-02.png",
  "../images/cards/minor-swords-03.png",
  "../images/cards/minor-swords-04.png",
  "../images/cards/minor-swords-05.png",
  "../images/cards/minor-swords-06.png",
  "../images/cards/minor-swords-07.png",
  "../images/cards/minor-swords-08.png",
  "../images/cards/minor-swords-09.png",
  "../images/cards/minor-swords-10.png",
  "../images/cards/minor-swords-11.png",
  "../images/cards/minor-swords-12.png",
  "../images/cards/minor-swords-13.png",
  "../images/cards/minor-swords-14.png",
  "../images/cards/minor-wands-01.png",
  "../images/cards/minor-wands-02.png",
  "../images/cards/minor-wands-03.png",
  "../images/cards/minor-wands-04.png",
  "../images/cards/minor-wands-05.png",
  "../images/cards/minor-wands-06.png",
  "../images/cards/minor-wands-07.png",
  "../images/cards/minor-wands-08.png",
  "../images/cards/minor-wands-09.png",
  "../images/cards/minor-wands-10.png",
  "../images/cards/minor-wands-11.png",
  "../images/cards/minor-wands-12.png",
  "../images/cards/minor-wands-13.png",
  "../images/cards/minor-wands-14.png"
].map(path=>new URL(path,self.registration.scope).href);
const known=new Set(files);
const appPage=new URL("index.html",self.registration.scope).href;

self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(cacheName);
    await cache.addAll(files.map(url=>new Request(url,{cache:"reload"})));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=="GET")return;
  const path=url.origin+url.pathname;
  const inScope=url.href.startsWith(self.registration.scope);
  if(!inScope && !known.has(path))return;
  if(request.mode==="navigate"){
    if(!inScope)return;
    event.respondWith((async()=>{
      const cache=await caches.open(cacheName);
      return await cache.match(appPage)||await fetch(request);
    })());
    return;
  }
  if(!known.has(path))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    return await cache.match(path)||await fetch(request);
  })());
});

