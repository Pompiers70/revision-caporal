// Mode hors connexion : l'appli s'ouvre sans réseau après une première ouverture en ligne.
const V='caporal-v3', IMG='caporal-photos-v1';
const CORE=['./','manifest.webmanifest?v=6','icon-180.png?v=6','icon-192.png?v=6','icon-512.png?v=6','pdf.min.js','pdf.worker.min.js','guides/index.json','guides/nouveautes.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('caporal-')&&n!==V&&n!==IMG).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
const net=async(r,key)=>{const x=await fetch(r.mode==='navigate'?new Request(r.url,{cache:'no-cache',credentials:'same-origin'}):r);if(x.ok)await (await caches.open(V)).put(key||r,x.clone());return x};
const timed=(p,ms)=>Promise.race([p,new Promise((_,k)=>setTimeout(()=>k(new Error('lent')),ms))]);
// Réseau d'abord (3 s maximum), sinon la copie gardée sur le téléphone.
const fresh=async(e,key)=>{const p=net(e.request,key);e.waitUntil(p.catch(()=>{}));try{return await timed(p,3000)}catch(_){return await caches.match(key||e.request,{cacheName:V})||p}};
const kept=async(r,name)=>{const h=await caches.match(r.url,{cacheName:name});if(h)return h;const x=await fetch(r);if(x.ok||x.type==='opaque')await (await caches.open(name)).put(r.url,x.clone());return x};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==='navigate')return e.respondWith(fresh(e,'./'));
  if(u.pathname.endsWith('version.json'))return;
  if(/\/guides\/\w+\.json$/.test(u.pathname))return e.respondWith(fresh(e));
  if(u.pathname.endsWith('.pdf'))return;
  return e.respondWith(kept(r,V));
 }
 if(/(^|\.)(wikimedia\.org|googleapis\.com|gstatic\.com)$/.test(u.hostname))e.respondWith(kept(r,IMG));
});
self.addEventListener('message',e=>{const l=e.data&&e.data.photos;if(Array.isArray(l))e.waitUntil((async()=>{const c=await caches.open(IMG);for(const u of l){try{if(!await c.match(u)){const x=await fetch(u,{mode:'no-cors'});if(x.ok||x.type==='opaque')await c.put(u,x)}}catch(_){}}})())});
