// Garde le jeu sur le téléphone. Écrit par tools/pack_app.py : chaque version a sa propre réserve.
// Une nouvelle version se télécharge en arrière-plan et sert à l'ouverture suivante du jeu.
const CACHE = 'soulkindle-a94cab0456';
const FILES = [
 "./",
 "donnees-14869d6c39.bin",
 "godot-33c94cb317.js",
 "icon-180.png",
 "icon-192.png",
 "icon-512.png",
 "icon-maskable-512.png",
 "index.audio.position.worklet.js",
 "index.audio.worklet.js",
 "manifest.webmanifest",
 "moteur-2862a06f11.bin"
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c =>
  Promise.all(FILES.map(async f => {
    // Les gros fichiers portent leur empreinte dans leur nom : la copie du navigateur est toujours la bonne.
    const r = await fetch(new Request(f, { cache: /-[0-9a-f]{10}\./.test(f) ? 'default' : 'reload' }));
    if (!r.ok) throw new Error(f + ' ' + r.status);
    await c.put(f, r);
  })))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys =>
  Promise.all(keys.filter(k => k.startsWith('soulkindle-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
