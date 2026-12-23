// Keeps the whole app on the device so that it opens without a connection.
// VERSION changes whenever any file changes, which makes devices fetch the new copy once.
const VERSION='spanish-5f44441f1d';
const FILES=["./", "index.html", "words.json", "manifest.webmanifest", "fraunces.woff2", "inter400.woff2", "inter600.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "a/index.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('spanish-')&&k!==VERSION||k.startsWith('es-audio-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(new URL(e.request.url).pathname.endsWith('.mp3')){e.respondWith(caches.open('es-sounds').then(async c=>await c.match(e.request)||fetch(e.request)));return}
  e.respondWith(caches.open(VERSION).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&e.request.url.split(/[?#]/)[0].endsWith('/')&&await c.match('./'))||fetch(e.request)));
});
