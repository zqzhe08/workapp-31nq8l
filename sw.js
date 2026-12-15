/* 体育部工具箱 — 统一离线缓存（管跑操 + 体测两个子应用） */
const CACHE = "hub-" + "20261216-3";
const ASSETS = [
  "./", "./index.html", "./manifest.webmanifest", "./gate.js",
  "./icon-180.png", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png",
  "./paocao/index.html", "./paocao/manifest.webmanifest",
  "./paocao/icon-180.png", "./paocao/icon-192.png", "./paocao/icon-512.png", "./paocao/icon-maskable-512.png",
  "./ticheng/index.html", "./ticheng/scoring.js", "./ticheng/manifest.webmanifest",
  "./ticheng/icon-180.png", "./ticheng/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((clients) => Promise.all(clients.map((client) => {
        try { return client.navigate(client.url); } catch (e) { return null; }
      })))
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);

    if (request.mode === "navigate") {
      const scopePath = new URL(self.registration.scope).pathname;
      const rel = url.pathname.slice(scopePath.length);
      let target = "./index.html";
      if (rel === "paocao" || rel.startsWith("paocao/")) target = "./paocao/index.html";
      else if (rel === "ticheng" || rel.startsWith("ticheng/")) target = "./ticheng/index.html";
      const cached = await cache.match(target, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const res = await fetch(request);
        if (res && res.ok) cache.put(target, res.clone()).catch(() => {});
        return res;
      } catch (err) {
        const shell = await cache.match("./index.html");
        if (shell) return shell;
        throw err;
      }
    }

    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(request);
      if (res && res.ok) cache.put(request, res.clone()).catch(() => {});
      return res;
    } catch (err) {
      const shell = await cache.match("./index.html");
      if (shell) return shell;
      throw err;
    }
  })());
});
