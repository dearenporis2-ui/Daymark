const CACHE='axis-tracker-v24';const CORE=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./icon.svg','./assets/fonts/dm-sans-latin.woff2','./assets/fonts/dm-sans-latin-ext.woff2','./assets/fonts/manrope-latin.woff2','./assets/fonts/manrope-latin-ext.woff2'];self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>{if(!self.registration.active)return self.skipWaiting()})));self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting()});self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return response}).catch(()=>caches.match('./index.html'))))});















