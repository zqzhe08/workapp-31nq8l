/* 工作小程序 — 统一离线缓存（网络优先，联网时总是拿最新版） */
const CACHE = "hub-" + "20261223-4";
const ASSETS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icon-180.png", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png",
  "./icon-hub-180.png", "./icon-hub-192.png", "./icon-hub-512.png", "./icon-hub-maskable-512.png",
  "./paocao/index.html", "./paocao/manifest.webmanifest",
  "./paocao/icon-180.png", "./paocao/icon-192.png", "./paocao/icon-512.png", "./paocao/icon-maskable-512.png",
  "./ticheng/index.html", "./ticheng/scoring.js", "./ticheng/manifest.webmanifest",
  "./ticheng/icon-180.png", "./ticheng/icon-512.png",
  "./qiandao/index.html", "./qiandao/manifest.webmanifest",
  "./qiandao/icon-180.png", "./qiandao/icon-192.png", "./qiandao/icon-512.png", "./qiandao/icon-maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(ASSETS.map(async (url) => {
      try {
        const res = await fetch(new Request(url, { cache: "reload" }));
        if (res && res.ok) await cache.put(url, res);
      } catch (err) { /* 单个文件失败不影响整体 */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)));
    await self.clients.claim();
    const clients = await self.clients.matchAll({ type: "window" });
    await Promise.all(clients.map((client) => {
      try { return client.navigate(client.url); } catch (e) { return null; }
    }));
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const scopePath = new URL(self.registration.scope).pathname;

  if (request.mode === "navigate") {
    const rel = url.pathname.slice(scopePath.length);
    let target = "./index.html";
    if (rel === "paocao" || rel.startsWith("paocao/")) target = "./paocao/index.html";
    else if (rel === "ticheng" || rel.startsWith("ticheng/")) target = "./ticheng/index.html";
    else if (rel === "qiandao" || rel.startsWith("qiandao/")) target = "./qiandao/index.html";

    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const res = await fetch(request, { cache: "no-cache" });
        if (res && res.ok) {
          cache.put(target, res.clone()).catch(() => {});
          return res;
        }
        throw new Error("bad response");
      } catch (err) {
        const cached = await cache.match(target, { ignoreSearch: true });
        if (cached) return cached;
        const shell = await cache.match("./index.html");
        if (shell) return shell;
        throw err;
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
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
