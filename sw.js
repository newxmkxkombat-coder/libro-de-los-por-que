const CACHE = "libro-porque-v24";
importScripts("preguntas.js");
const ARCHIVOS = ["./", "index.html", "styles.css", "animaciones.css", "app.js", "preguntas.js", "animaciones.js", "extras.js", "lib2.js", "anim2.css", "escenas2.js", "escenas3.js", "escenas4.js", "escenas5.js", "escenas6.js", "escenas7.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
const AUDIOS = PREGUNTAS.flatMap(q => Array.from({ length: q.pasos.length + 1 }, (_, i) => `audio/${q.id}-${i}.mp3`));
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(async c => { await Promise.all(ARCHIVOS.map(a => c.add(new Request(a, { cache: "reload" })))); await Promise.allSettled(AUDIOS.map(a => c.add(a))); })); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const esAudio = /\.mp3$/.test(new URL(e.request.url).pathname);
  if (esAudio) { e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(ch => ch.put(e.request, c)); return r; }))); return; }
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const c = r.clone(); caches.open(CACHE).then(ch => ch.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
