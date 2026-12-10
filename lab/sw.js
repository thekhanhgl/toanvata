const cacheName='pks-vector-'+new URL(self.registration.scope).pathname+'-4';
const urls=['./','index.html','style.css','app.mjs','model.mjs','research.html','research.mjs','words.mjs','about.html','trial.html','trial.mjs','trial-model.mjs','comparison.mjs'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(urls))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const prefix='pks-vector-'+new URL(self.registration.scope).pathname+'-';for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const addr=new URL(event.request.url);addr.search='';addr.hash='';
 if(event.request.method==='GET'&&urls.includes(addr.href))event.respondWith(caches.open(cacheName).then(async c=>(await c.match(addr.href))||fetch(event.request)));
});
