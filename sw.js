const CACHE_NAME = 'app-agus-v2';
const urlsToCache = [
  './',
  './index.html',
  './404.html',
  './styles.css',
  './script.js',
  './LogoCaballo.jpg',
  './manifest.json',
  './Presupuesto/presupuesto.html',
  './Presupuesto/presupuesto.css',
  './Presupuesto/presupuesto.js'
];

// Instalación del Service Worker
self.addEventListener('install', (event) => {
  console.log('Service Worker instalando...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache abierto:', CACHE_NAME);
        return cache.addAll(urlsToCache);
      })
      .catch((error) => {
        console.error('Error al cachear archivos:', error);
      })
  );
});

// Activación del Service Worker
self.addEventListener('activate', (event) => {
  console.log('Service Worker activando...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Eliminando cache antiguo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Interceptar peticiones de red
self.addEventListener('fetch', (event) => {
  // Solo interceptar peticiones GET
  if (event.request.method !== 'GET') {
    return;
  }

  // Evitar interceptar peticiones a APIs externas
  if (event.request.url.includes('cdnjs.cloudflare.com') || 
      event.request.url.includes('fonts.googleapis.com') ||
      event.request.url.includes('github.com')) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Retornar desde cache si está disponible
        if (response) {
          console.log('Sirviendo desde cache:', event.request.url);
          return response;
        }
        
        // Si no está en cache, hacer la petición a la red
        return fetch(event.request)
          .then((response) => {
            // Verificar que la respuesta sea válida
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // Solo cachear archivos locales
            if (event.request.url.startsWith(self.location.origin) || 
                event.request.url.startsWith('./') ||
                event.request.url.startsWith('http://localhost')) {
              
              // Clonar la respuesta para poder almacenarla en cache
              const responseToCache = response.clone();

              caches.open(CACHE_NAME)
                .then((cache) => {
                  cache.put(event.request, responseToCache);
                  console.log('Archivo cacheado:', event.request.url);
                })
                .catch((error) => {
                  console.error('Error al cachear:', error);
                });
            }

            return response;
          })
          .catch((error) => {
            console.error('Error en fetch:', error);
            
            // Si falla la red, mostrar página offline solo para documentos
            if (event.request.destination === 'document') {
              console.log('Redirigiendo a página offline');
              return caches.match('./index.html');
            }
          });
      })
  );
});

// Manejo de mensajes del cliente
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
