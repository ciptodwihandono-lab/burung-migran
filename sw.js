// Menyimpan aplikasi di perangkat supaya terbuka tanpa internet. Versi baru diunduh di latar belakang dan dipakai saat dibuka berikutnya.
const V='burung-migran-5dbd88022ab8-suara2-kawanan2-laju2-banding2',ISI=['./','manifest.webmanifest','ikon-192.png','ikon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ISI.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('burung-migran-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 // halaman utama dari simpanan; halaman lain (mis. peta-migrasi-dunia.html) dari jaringan, dan tanpa internet jatuh ke halaman utama
 const utama=/\/(index\.html)?$/.test(new URL(r.url).pathname);
 e.respondWith(caches.open(V).then(async c=>r.mode==='navigate'?(utama&&await c.match('./'))||fetch(r).catch(()=>c.match('./')):(await c.match(r,{ignoreSearch:true}))||fetch(r)))});
