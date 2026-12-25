self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
 e.respondWith(fetch(e.request).then(function(r){
  var copy=r.clone();
  caches.open('agenda-v2').then(function(c){c.put(e.request,copy);});
  return r;
 }).catch(function(){return caches.match(e.request);}));
});
