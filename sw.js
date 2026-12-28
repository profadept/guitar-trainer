/* Guitar Trainer v8.1.0 — publish only with matching verified assets. */
(function registerMultiAssetWorker(runtime, config) {
  const scope = new URL(runtime.registration.scope);
  const prefix = 'guitar-trainer-pwa:' + encodeURIComponent(scope.href) + ':';
  const cacheName = prefix + config.fingerprint;
  const files = new Map(
    Object.entries(config.assets).map(([name, info]) => {
      const url = new URL(name, scope);
      return [url.pathname, { ...info, url: url.href }];
    })
  );
  const entry = files.get(new URL('guitar_trainer.html', scope).pathname);
  const recovery = new URL('recover.html', scope).pathname;

  async function verified(response, asset) {
    try {
      if (
        !response ||
        response.status !== 200 ||
        response.redirected ||
        response.url !== asset.url ||
        response.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !==
          asset.contentType.split(';')[0]
      )
        return false;
      const bytes = await response.clone().arrayBuffer();
      if (bytes.byteLength !== asset.bytes) return false;
      const hash = await runtime.crypto.subtle.digest('SHA-256', bytes);
      const hex = Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('');
      return hex === asset.sha256;
    } catch {
      return false;
    }
  }

  async function download(asset) {
    const response = await runtime.fetch(asset.url, {
      cache: 'reload',
      mode: 'same-origin',
      credentials: 'same-origin',
      redirect: 'error',
    });
    if (!(await verified(response, asset))) throw Error('Unverified shell asset: ' + asset.url);
    return response;
  }

  async function complete(cache) {
    const expected = [...files.values()].map(({ url }) => url).sort();
    const actual = (await cache.keys()).map(({ url }) => url).sort();
    if (JSON.stringify(actual) !== JSON.stringify(expected)) return false;
    for (const asset of files.values()) {
      if (!(await verified(await cache.match(asset.url), asset))) return false;
    }
    return true;
  }

  runtime.addEventListener('install', (event) => {
    event.waitUntil(
      (async () => {
        // No cache is created before ALL required responses verify. Never
        // overwrite an already existing cache with the same fingerprint.
        if (await runtime.caches.has(cacheName)) {
          if (!(await complete(await runtime.caches.open(cacheName))))
            throw Error('Existing candidate cache incomplete or invalid');
          return;
        }
        const downloaded = await Promise.all(
          Array.from(files.values(), async (asset) => [asset.url, await download(asset)])
        );
        try {
          const cache = await runtime.caches.open(cacheName);
          for (const [url, response] of downloaded) await cache.put(url, response);
          if (!(await complete(cache))) throw Error('Candidate cache verification failed');
        } catch (error) {
          await runtime.caches.delete(cacheName);
          throw error;
        }
        // No skipWaiting: the previous controlled clients must close.
      })()
    );
  });

  runtime.addEventListener('activate', (event) => {
    event.waitUntil(
      (async () => {
        // Recheck before any cleanup. If storage was lost in the interim,
        // do not delete the previous cache; requests still fail closed.
        if (
          !(await runtime.caches.has(cacheName)) ||
          !(await complete(await runtime.caches.open(cacheName)))
        )
          throw Error('Candidate cache unavailable at activation');
        const keys = await runtime.caches.keys();
        await Promise.all(
          keys
            .filter(
              (key) =>
                key !== cacheName &&
                key.startsWith(prefix) &&
                /^[0-9a-f]{64}$/.test(key.slice(prefix.length))
            )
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
    const navigation = event.request.mode === 'navigate';
    const root = navigation && url.pathname === scope.pathname;
    const asset = root ? entry : files.get(url.pathname);
    // Retain entry/recovery navigation aliases, but never alias query-bearing
    // resource requests to a cached content-addressed payload.
    if (
      !asset ||
      (url.search && (!navigation || (!root && asset !== entry && url.pathname !== recovery)))
    )
      return;

    event.respondWith(
      (async () => {
        try {
          const cache = await runtime.caches.open(cacheName);
          const stored = await cache.match(asset.url);
          if (await verified(stored, asset)) return stored;
          // Missing or corrupt bytes can be repaired only from the exact
          // installed release; never serve an unverified network fallback.
          const response = await download(asset);
          await cache.put(asset.url, response.clone());
          return response;
        } catch {
          return new runtime.Response('Offline — verified app shell unavailable. Retry online.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
          });
        }
      })()
    );
  });
})(self,{"fingerprint":"d26071f32be7ccc86eb757ebaab321086410df4dc1fefdfc040e8db613655998","assets":{"asset-manifest.json":{"bytes":3568,"sha256":"c8f8b0b54349af203c5a468b3cdf863d2046c589f85207a96f2a664b2b335243","contentType":"application/json; charset=utf-8"},"assets/bootstrap.3845fa0880eaa0e7dc8c9de2e1673a3b250a885e15936d5c9960bfc34ea99972.js":{"bytes":580654,"sha256":"3845fa0880eaa0e7dc8c9de2e1673a3b250a885e15936d5c9960bfc34ea99972","contentType":"application/javascript; charset=utf-8"},"assets/compact-practice.63d96e57b3de214ebffea8a766edb5953c6ab62712db63a5623776a310c7bd3b.css":{"bytes":1428,"sha256":"63d96e57b3de214ebffea8a766edb5953c6ab62712db63a5623776a310c7bd3b","contentType":"text/css; charset=utf-8"},"assets/foundation.c22f0b40bd93f95d55a8454d0eaee065216245f6bd51bf8263b5fb01f746a189.css":{"bytes":41054,"sha256":"c22f0b40bd93f95d55a8454d0eaee065216245f6bd51bf8263b5fb01f746a189","contentType":"text/css; charset=utf-8"},"assets/guided-overrides.b81e71fbd45b0ac88feb6a3ed28bf8b09f36c8bcb649adc8dc62f6d08c7f7c4b.css":{"bytes":8198,"sha256":"b81e71fbd45b0ac88feb6a3ed28bf8b09f36c8bcb649adc8dc62f6d08c7f7c4b","contentType":"text/css; charset=utf-8"},"assets/legacy-source.0a5c7a5de46005d1db6b22923026796a118b9749fd78f54385eb5741e7ec1354.txt":{"bytes":207290,"sha256":"0a5c7a5de46005d1db6b22923026796a118b9749fd78f54385eb5741e7ec1354","contentType":"text/plain; charset=utf-8"},"assets/stage-tools.b072817f4a5af7be20567a1cf12a833ec28624816edd2825a8c7a3f6510cdeb2.css":{"bytes":259,"sha256":"b072817f4a5af7be20567a1cf12a833ec28624816edd2825a8c7a3f6510cdeb2","contentType":"text/css; charset=utf-8"},"guitar_trainer.html":{"bytes":11861,"sha256":"eb5e4a38a1d894e1f9d292a18e90b2edaf39b7072c81a199700357f7f40db762","contentType":"text/html; charset=utf-8"},"icon-192.png":{"bytes":9062,"sha256":"3dc48d93792e1a9bf991588c36c440db624af6a1a26f8f08ad3ad12581bfab70","contentType":"image/png"},"icon-512.png":{"bytes":18865,"sha256":"15529108b9e8628ed77c4fd98577a211cd7654df18cbf41329c60fd4f111f2e4","contentType":"image/png"},"manifest.webmanifest":{"bytes":610,"sha256":"5dda7b233b8be7cb612a67e37fa90e26d942072cd398b88a45223883f6fa7bdb","contentType":"application/manifest+json"},"recover.html":{"bytes":4099,"sha256":"c95cc2cead7db55c730f29a6d3e2cf8ed26b5eaaa2e8f82bbb8fbe48c1da994d","contentType":"text/html; charset=utf-8"}}});
