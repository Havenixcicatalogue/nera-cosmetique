/* Service worker minimal — rend le site installable et met en cache
   la coquille de l'app (HTML/CSS/JS) pour un chargement plus rapide.
   Les images produits (Unsplash) restent chargées depuis le réseau. */

const CACHE_NAME = "nera-shell-v1";
const SHELL_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./script.js",
  "./manifest.json",
  "./assets/logo.png",
  "./icons/logo-192.png",
  "./icons/logo-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_FILES))
      .catch(() => { /* si un fichier manque, on n'empêche pas l'installation */ })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if(req.method !== "GET") return;

  // Coquille du site : réseau d'abord, cache en secours (toujours à jour si connexion dispo)
  if(SHELL_FILES.some((f) => req.url.endsWith(f.replace("./", "")))){
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }
});
