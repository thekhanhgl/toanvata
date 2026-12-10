const cacheName='pks-vector-'+new URL(self.registration.scope).pathname+'-1';
const urls=['./','index.html','style.css','app.mjs','model.mjs','research.html','research.mjs'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(urls))));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const addr=new URL(event.request.url);addr.search='';
 if(event.request.method==='GET'&&urls.includes(addr.href))event.respondWith(caches.open(cacheName).then(async c=>(await c.match(addr.href))||fetch(event.request)));
});
