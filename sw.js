/* غيّر الرقم مع كل تحديث. ولو art.js نفسه اتغيّر، غيّر رقمه هنا وفي ARTV جوه index.html */
const V='layla-7',ART='art.js?v=6',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
/* الرسومات بتتحفظ لوحدها: لو ما نزلتش دلوقتي ما توقفش التحديث */
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))).then(()=>c.add(ART).catch(()=>{}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('layla-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=(q,r)=>{if(r.ok&&r.status==200){const c=r.clone();caches.open(V).then(x=>x.put(q,c)).catch(()=>{})}return r};
/* الصفحة: من النت الأول، ولو اتأخر 5 ثواني نفتح النسخة المحفوظة */
const net=q=>{const n=fetch(q).then(r=>keep(q,r)),old=()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode=='navigate'?caches.match('index.html'):undefined));
 return Promise.race([n,new Promise(r=>setTimeout(r,5000))]).then(r=>r||old().then(o=>o||n)).catch(()=>old().then(o=>o||Response.error()))};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET')return;
 if(u.origin==location.origin){if(u.pathname.endsWith('/art.js'))e.respondWith(q.cache=='reload'?fetch(q).then(r=>keep(q,r)):caches.match(q).then(r=>r||fetch(q).then(n=>keep(q,n))));else e.respondWith(net(q))}
 else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(q,c)).catch(()=>{});return n})))});
