const C='epidomata-v3',F=['./','index.html','engine.js','data.js','app.js','legal.js','fonts/plex-greek-400.woff2','fonts/plex-greek-500.woff2','fonts/plex-greek-600.woff2','fonts/plex-latin-400.woff2','fonts/plex-latin-500.woff2','fonts/plex-latin-600.woff2','fonts/serif-greek-600.woff2','fonts/serif-latin-600.woff2','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
const key=u=>{const x=new URL(u);x.search='';return x.href};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Always ask the server first; use the saved copy only when offline.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();e.waitUntil(caches.open(C).then(x=>x.put(key(r.url),c)))}return res}).catch(()=>caches.match(key(r.url))))});
