/* Guarda la app para usarla sin internet. Al cambiar la versión se renueva todo. */
const CACHE='kubito-bda4e1be59';
const FILES=["./", "manifest.webmanifest", "solver.worker.js", "vendor/cube.js", "vendor/solve.js", "fonts/rocknroll.woff2", "fonts/rocknroll-kana.woff2", "fonts/mplus-500.woff2", "fonts/mplus-700.woff2", "fonts/mplus-800.woff2", "icons/icono-192.png", "icons/apple-touch-icon.png"];
addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kubito-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  /* la página: primero internet, para recibir mejoras; si no hay, la guardada */
  if(r.mode==='navigate')return e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put('./',y)))}return x}).catch(()=>caches.open(CACHE).then(c=>c.match('./'))));
  e.respondWith(caches.open(CACHE).then(c=>c.match(r,{ignoreSearch:true})).then(m=>m||fetch(r)))});
