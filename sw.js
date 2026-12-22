// Menyimpan peta dunia di perangkat supaya terbuka tanpa internet. Versi baru diunduh di latar belakang dan dipakai saat dibuka berikutnya.
const V='burung-migran-dunia-1',ISI=['./','peta-indonesia.html','manifest.webmanifest','ikon-192.png','ikon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ISI.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('burung-migran-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 // navigasi: halaman yang tersimpan dipakai dulu (mis. peta-indonesia.html), baru jatuh ke './' (peta dunia)
 e.respondWith(caches.open(V).then(async c=>(r.mode==='navigate'?(await c.match(r,{ignoreSearch:true})||await c.match('./')):await c.match(r,{ignoreSearch:true}))||fetch(r)))});
