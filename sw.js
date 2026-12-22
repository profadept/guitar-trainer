/* Guitar Trainer v8.0.0 — publish with its matching HTML only. */
(function registerReleaseWorker(runtime, config) {
  const scope = new URL(runtime.registration.scope);
  const prefix = 'guitar-trainer-pwa:' + encodeURIComponent(scope.href) + ':';
  const cacheName = prefix + config.fingerprint;
  const files = new Map(
    Object.entries(config.assets).map(([name, digest]) => {
      const url = new URL(name, scope);
      return [url.pathname, { url: url.href, digest }];
    })
  );
  const entry = files.get(new URL('guitar_trainer.html', scope).pathname);

  async function verified(response, asset) {
    if (!response || !response.ok || response.redirected) return false;
    const bytes = await response.clone().arrayBuffer();
    const digest = await runtime.crypto.subtle.digest('SHA-256', bytes);
    const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
    return hex === asset.digest;
  }

  async function download(asset) {
    const response = await runtime.fetch(asset.url, { cache: 'reload', redirect: 'error' });
    if (!(await verified(response, asset)))
      throw Error('Release asset failed verification: ' + asset.url);
    return response;
  }

  runtime.addEventListener('install', (event) => {
    event.waitUntil(
      (async () => {
        // Fetch and check every required asset before creating a new cache.
        // An existing cache with this identity must be complete; never overwrite it.
        if (await runtime.caches.has(cacheName)) {
          const cache = await runtime.caches.open(cacheName);
          for (const asset of files.values()) {
            if (!(await verified(await cache.match(asset.url), asset))) {
              throw Error('Existing release cache is incomplete');
            }
          }
          return;
        }
        const downloaded = await Promise.all(
          Array.from(files.values(), async (asset) => [asset.url, await download(asset)])
        );
        try {
          const cache = await runtime.caches.open(cacheName);
          for (const [url, response] of downloaded) await cache.put(url, response);
        } catch (error) {
          await runtime.caches.delete(cacheName);
          throw error;
        }
        // Deliberately do not skipWaiting: controlled old documents must close.
      })()
    );
  });

  runtime.addEventListener('activate', (event) => {
    event.waitUntil(
      (async () => {
        // Scope-specific cleanup only. Preserve legacy caches and unrelated apps.
        const keys = await runtime.caches.keys();
        await Promise.all(
          keys
            .filter((key) => key.startsWith(prefix) && key !== cacheName)
            .map((key) => runtime.caches.delete(key))
        );
        await runtime.clients.claim();
      })()
    );
  });

  runtime.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (url.origin !== scope.origin) return;
    const asset =
      files.get(url.pathname) ||
      (event.request.mode === 'navigate' && url.pathname === scope.pathname ? entry : null);
    if (!asset) return;
    event.respondWith(
      (async () => {
        const cache = await runtime.caches.open(cacheName);
        const stored = await cache.match(asset.url);
        if (stored) return stored;
        // A missing asset may be repaired only by the exact installed release bytes,
        // never by the next release or by a server error page.
        try {
          const response = await download(asset);
          await cache.put(asset.url, response.clone());
          return response;
        } catch {
          return new runtime.Response('Offline — verified app shell unavailable', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          });
        }
      })()
    );
  });
})(self,{"fingerprint":"5ac903cf852afcdb6e1eac85e6c0e9acdb8f641aa2dca5d9c2340b4d545e582a","assets":{"guitar_trainer.html":"58c4735a2681492b5d0659d7b311fd178175d4707e753cc63cd5e17b40f9de12","manifest.webmanifest":"5dda7b233b8be7cb612a67e37fa90e26d942072cd398b88a45223883f6fa7bdb","icon-192.png":"3dc48d93792e1a9bf991588c36c440db624af6a1a26f8f08ad3ad12581bfab70","icon-512.png":"15529108b9e8628ed77c4fd98577a211cd7654df18cbf41329c60fd4f111f2e4","recover.html":"c95cc2cead7db55c730f29a6d3e2cf8ed26b5eaaa2e8f82bbb8fbe48c1da994d"}});
