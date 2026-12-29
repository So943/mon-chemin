/* Mon chemin : coquille hors ligne. L'audio n'est jamais mis en cache. */
const CACHE = 'mon-chemin-v16';
const COQUILLE = ['./', 'index.html', 'app.js?v=16', 'data.js?v=16', 'coran-data.js?v=16', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-180.png', 'icons/icon-512.png'];
const PHOTOS = ['img/abd-1.jpg', 'img/abd-2.jpg', 'img/abdos-1.jpg', 'img/abdos-2.jpg', 'img/add-1.jpg', 'img/add-2.jpg', 'img/epaules-1.jpg', 'img/epaules-2.jpg', 'img/gainage-1.jpg', 'img/hip-1.jpg', 'img/hip-2.jpg', 'img/legcurl-1.jpg', 'img/legcurl-2.jpg', 'img/legext-1.jpg', 'img/legext-2.jpg', 'img/negative-1.jpg', 'img/negative-2.jpg', 'img/pecs-1.jpg', 'img/pecs-2.jpg', 'img/pompes-1.jpg', 'img/pompes-2.jpg', 'img/pont-1.jpg', 'img/pont-2.jpg', 'img/presse-1.jpg', 'img/presse-2.jpg', 'img/reverse-1.jpg', 'img/reverse-2.jpg', 'img/rowing-1.jpg', 'img/rowing-2.jpg', 'img/superman-1.jpg', 'img/superman-2.jpg', 'img/suspension-1.jpg', 'img/tenue-1.jpg', 'img/tirage-1.jpg', 'img/tirage-2.jpg', 'img/traction-1.jpg', 'img/traction-2.jpg', 'img/triceps-1.jpg', 'img/triceps-2.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(COQUILLE).then(() => Promise.all(PHOTOS.map(p => c.add(p).catch(() => {}))))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('mon-chemin-') || k.startsWith('mon-elan-')) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const police = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (u.origin !== location.origin && !police) return; // audio et reste : réseau direct
  e.respondWith(caches.open(CACHE).then(async c => {
    const enCache = await c.match(r);
    const reseau = fetch(r).then(rep => { if (rep && (rep.ok || rep.type === 'opaque')) c.put(r, rep.clone()); return rep; }).catch(() => enCache);
    if (police && enCache) return enCache;
    return enCache || reseau;
  }));
});
