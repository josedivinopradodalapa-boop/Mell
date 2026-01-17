const CACHE_NAME = 'jdp-titanic-v1';
const assets = [
  '/',
  '/index.html',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
];

// INSTALAÇÃO: Guarda o que é essencial para não pesar na rede
self.addEventListener('install', evt => {
  evt.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      cache.addAll(assets);
    })
  );
});

// INTERCEPTAÇÃO: O "Server Walk" agindo entre a internet e o usuário
self.addEventListener('fetch', evt => {
  evt.respondWith(
    caches.match(evt.request).then(cacheRes => {
      // Se já tem no cache, entrega na hora. Se não, busca na rede.
      return cacheRes || fetch(evt.request);
    })
  );
});
