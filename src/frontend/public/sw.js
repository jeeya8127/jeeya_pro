// Notes4study Service Worker
// Cache version — bump this to invalidate old caches
const CACHE_VERSION = "notes4study-v1";
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const DYNAMIC_CACHE = `${CACHE_VERSION}-dynamic`;

// App shell resources to cache on install
const APP_SHELL = [
  "/",
  "/manifest.json",
  "/icon.svg",
];

// Patterns that should NEVER be cached (backend/API calls)
const SKIP_CACHE_PATTERNS = [
  /\/api\//,
  /\/_/,
  /canister/i,
  /icp0\.io/,
  /ic0\.app/,
  /localhost:4943/,
  /127\.0\.0\.1:4943/,
];

function shouldSkipCache(url) {
  return SKIP_CACHE_PATTERNS.some((pattern) => pattern.test(url));
}

// Install: cache the app shell
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

// Activate: clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter(
              (key) => key !== STATIC_CACHE && key !== DYNAMIC_CACHE
            )
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Fetch: smart caching strategy
self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle GET requests
  if (request.method !== "GET") return;

  // Skip cross-origin requests and backend API calls
  if (shouldSkipCache(request.url)) return;
  if (url.origin !== self.location.origin) return;

  // Static assets (JS, CSS, images, fonts) → cache-first
  const isStaticAsset =
    /\.(js|css|woff2?|ttf|otf|eot|png|jpg|jpeg|gif|webp|svg|ico)(\?.*)?$/.test(
      url.pathname
    );

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok) {
              const clone = response.clone();
              caches
                .open(DYNAMIC_CACHE)
                .then((cache) => cache.put(request, clone));
            }
            return response;
          })
      )
    );
    return;
  }

  // Navigation requests (HTML pages) → network-first with offline fallback
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const clone = response.clone();
            caches
              .open(DYNAMIC_CACHE)
              .then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then(
            (cached) =>
              cached ||
              caches.match("/").then(
                (shell) =>
                  shell ||
                  new Response(OFFLINE_PAGE, {
                    headers: { "Content-Type": "text/html" },
                  })
              )
          )
        )
    );
    return;
  }
});

// Offline fallback HTML
const OFFLINE_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Notes4study – Offline</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-direction: column;
      gap: 1rem;
      background: #0f1117;
      color: #e2e8f0;
      font-family: system-ui, sans-serif;
      text-align: center;
      padding: 2rem;
    }
    .icon {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, #3B5BDB, #7C3AED);
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 2rem;
      font-weight: 800;
      color: white;
      margin-bottom: 1rem;
    }
    h1 { font-size: 1.5rem; font-weight: 700; }
    p { color: #94a3b8; max-width: 320px; line-height: 1.6; }
    button {
      margin-top: 1.5rem;
      padding: 0.75rem 2rem;
      background: linear-gradient(135deg, #3B5BDB, #7C3AED);
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="icon">N4S</div>
  <h1>You are offline</h1>
  <p>Please check your internet connection and try again. Notes4study needs connectivity to load your notes.</p>
  <button onclick="window.location.reload()">Try again</button>
</body>
</html>`;
