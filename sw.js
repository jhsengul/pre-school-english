// Minik Harfler — servis çalışanı. İlk açılışta bütün dosyaları (yaklaşık 15 MB) saklar; sonra oyun internetsiz çalışır.
const VERSION = "v10";
const CACHE = `mh-${VERSION}`;
self.window = self;
importScripts("data.js");
const D = self.APP_DATA;
const FILES = [
  "./", "index.html", "style.css", "app.js", "data.js", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-180.png",
  "fonts/grandstander-latin-700-normal.woff2", "fonts/grandstander-latin-800-normal.woff2",
  "fonts/grandstander-latin-ext-700-normal.woff2", "fonts/grandstander-latin-ext-800-normal.woff2",
  "fonts/andika-latin-400-normal.woff2", "fonts/andika-latin-700-normal.woff2",
  "fonts/andika-latin-ext-400-normal.woff2", "fonts/andika-latin-ext-700-normal.woff2",
  ...D.words.map((w) => `img/${w.id}.webp`),
  ...D.faces.map((f) => `img/${f}.webp`),
  ...D.audio.map((k) => `audio/${k}.mp3`),
];

self.addEventListener("install", (e) => {
  // tek tek sakla: eksik bir dosya kurulumu bozmasın
  e.waitUntil(caches.open(CACHE).then(async (c) => {
    let next = 0;
    const worker = async () => { while (next < FILES.length) { const f = FILES[next++]; try { await c.add(f); } catch (x) {} } };
    await Promise.all(Array.from({ length: 6 }, worker));
  }).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Önce önbellek, yoksa ağ. Yeni sürüm için VERSION değerini artırın.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match("index.html"))));
});
