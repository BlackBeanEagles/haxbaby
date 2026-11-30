/* Cache only the public office shell and build assets, after explicit opt-in. */
const PREFIX = 'lost-pages-office-';
const CACHE = PREFIX + '__BUILD_VERSION__';
const liveOnly = (path) => /^\/(api\/|guestbook-review|signin|signout|callback)/.test(path);
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('message', (event) => {
  const reply = (value) => event.ports[0]?.postMessage(value);
  event.waitUntil(
    (async () => {
      if (event.data?.type === 'CLEAR_OFFLINE') {
        await Promise.all(
          (await caches.keys())
            .filter((key) => key.startsWith(PREFIX))
            .map((key) => caches.delete(key)),
        );
        reply({ ok: true });
        return;
      }
      if (event.data?.type !== 'SAVE_OFFLINE') return;
      try {
        const manifestResponse = await fetch('/offline-manifest.json', { cache: 'no-store' });
        if (!manifestResponse.ok) throw Error('manifest');
        const { assets } = await manifestResponse.json();
        const cache = await caches.open(CACHE);
        for (const url of ['/', '/about', '/archive', '/a-page-that-wandered-away', ...assets]) {
          const response = await fetch(url, { cache: 'reload' });
          if (!(response.ok || (url === '/a-page-that-wandered-away' && response.status === 404)))
            throw Error('asset');
          await cache.put(url, response);
        }
        await cache.put('/__offline-ready', new Response('ready'));
        await Promise.all(
          (await caches.keys())
            .filter((key) => key.startsWith(PREFIX) && key !== CACHE)
            .map((key) => caches.delete(key)),
        );
        reply({ ok: true });
      } catch {
        await caches.delete(CACHE);
        reply({ ok: false });
      }
    })(),
  );
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || request.method !== 'GET' || liveOnly(url.pathname))
    return;
  event.respondWith(
    (async () => {
      const keys = (await caches.keys()).filter((key) => key.startsWith(PREFIX)).reverse();
      let cached;
      for (const key of keys) {
        const cache = await caches.open(key);
        if (await cache.match('/__offline-ready')) {
          cached = cache;
          break;
        }
      }
      if (!cached) return fetch(request);
      if (request.mode === 'navigate') {
        try {
          return await fetch(request);
        } catch {
          const exact = await cached.match(url.pathname);
          if (exact) return exact;
          const lost = await cached.match('/a-page-that-wandered-away');
          if (!lost) throw Error('Office not saved');
          return new Response(await lost.text(), {
            status: 404,
            headers: { 'Content-Type': 'text/html;charset=utf-8', 'X-Offline-Office': 'true' },
          });
        }
      }
      return (await cached.match(request)) || fetch(request);
    })(),
  );
});
