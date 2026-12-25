importScripts('notify.js');
const C='epidomata-v5',F=['./','index.html','style.css','engine.js','data.js','app.js','legal.js','questions.js','assistant.js','notify.js','apply.js','apply-ui.js','install.js','pdf.js','pdf-font.js','live.js','feed.json','fonts/plex-greek-400.woff2','fonts/plex-greek-500.woff2','fonts/plex-greek-600.woff2','fonts/plex-latin-400.woff2','fonts/plex-latin-500.woff2','fonts/plex-latin-600.woff2','fonts/serif-greek-600.woff2','fonts/serif-latin-600.woff2','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
const key=u=>{const x=new URL(u);x.search='';return x.href};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==Notify.BOX).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Always ask the server first; use the saved copy only when offline.
// A page that has moved to another address is handed back as it is, so the browser itself follows the move.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r.url,{cache:'no-cache',redirect:r.mode==='navigate'?'manual':'follow'}).then(res=>{if(res.ok&&!res.redirected){const c=res.clone();e.waitUntil(caches.open(C).then(x=>x.put(key(r.url),c)))}return res}).catch(()=>caches.match(key(r.url))))});
// Installed app (Windows, Chrome, Edge): the browser wakes this up now and then to look for reminders.
self.addEventListener('periodicsync',e=>{if(e.tag==='benefits')e.waitUntil(Notify.run(self.registration))});
self.addEventListener('notificationclick',e=>{const to='./'+(e.notification.data||'#alerts');e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(w=>w.length?w[0].focus().then(c=>c.navigate(to)).catch(()=>{}):self.clients.openWindow(to)))});
