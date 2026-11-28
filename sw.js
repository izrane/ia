self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // 1) API / TTS : jamais de cache
  if (url.pathname.includes('/api/') ||
      url.hostname === 'huggingface.co' ||
      url.hostname.endsWith('.huggingface.co') ||
      url.hostname === 'web.melodyno.com' ||
      url.hostname === 'social.melodyno.com' ||
      url.hostname === 'i.melodyno.com') {
    return;
  }

  // 2) CDN : cache d'abord
  if (url.origin !== self.location.origin) {
    event.respondWith(
      caches.match(event.request).then((r) => r || fetch(event.request))
    );
    return;
  }

  // 3) Tes fichiers : réseau d'abord, cache en secours
  event.respondWith(
    fetch(event.request)
      .then((reponse) => {
        if (reponse.ok) {
          const copie = reponse.clone();
          event.waitUntil(
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copie))
          );
        }
        return reponse;
      })
      .catch(() =>
        caches.match(event.request).then((r) =>
          r || (event.request.mode === 'navigate'
            ? caches.match('/index.html')
            : Response.error())
        )
      )
  );
});
