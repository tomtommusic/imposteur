// Jeu hors ligne : réseau d'abord (pour recevoir les mises à jour), copie locale sinon.
const PRE='imposteurs-',C=PRE+'v14',F=['./','imposteur.html','loup-garou.html','boulette.html','dictionnaire.html','gribouillis.html','ecran.html','labygemmes.html','laby-moteur.js','laby-dessin.js','chalet.html','chalet-moteur.js','chalet-dessin.js','chango.woff2','commun.css','commun.js','mots.js','dico.js','dessin.js','peerjs.min.js','manifest.webmanifest','bowlby-one.woff2','figtree.woff2','grenze.woff2','titan.woff2','abril.woff2','caveat.woff2','lilita.woff2','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
// Ne toucher qu'aux caches de ce dépôt : le domaine est partagé avec les autres outils.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,b)))}return a}).catch(async()=>{const c=await caches.open(C);return await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('./'):undefined)||Response.error()}))});
