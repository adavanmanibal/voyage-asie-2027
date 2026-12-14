// Garde le carnet lisible sans réseau (train, métro, Chine sans VPN).
// Réseau d'abord pour avoir la dernière version, cache en secours.
const CACHE = "asie2027-v12";
const CORE = [
  "./", "index.html", "style.css?v=12", "app.js?v=12", "trip.js?v=12", "leaflet.js?v=12", "leaflet.css?v=12",
  "barlow-400.woff2", "barlow-500.woff2", "barlow-600.woff2", "barlow-700.woff2", "barlow-sc-600.woff2", "barlow-sc-700.woff2",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("asie2027-") && k !== CACHE && k !== CACHE + "-tiles").map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Tuiles de carte déjà vues : cache d'abord, plafonné.
  if (url.hostname === "server.arcgisonline.com") {
    e.respondWith(
      caches.open(CACHE + "-tiles").then(async (c) => {
        const hit = await c.match(req);
        if (hit) return hit;
        try {
          const res = await fetch(req);
          if (res.ok || res.type === "opaque") {
            c.put(req, res.clone());
            c.keys().then((k) => { if (k.length > 600) k.slice(0, k.length - 600).forEach((r) => c.delete(r)); });
          }
          return res;
        } catch (err) {
          return hit || Response.error();
        }
      })
    );
    return;
  }

  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("index.html")))
  );
});
