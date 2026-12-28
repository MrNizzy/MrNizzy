/* MrNizzy offline-first service worker (vanilla, no dependencies). */

const CACHE_NAME = 'mrnizzy-static-v1';
const OFFLINE_URL = '/offline.html';
const SPA_SHELL_URL = '/';

const PRECACHE_URLS = [
  '/',
  '/offline.html',
  '/site.webmanifest',
  '/favicon.ico',
  '/favicon.png',
  '/apple-touch-icon.png',
  '/icon-192.png',
  '/icon-512.png',
  '/cv-brallan-hernandez.pdf',
  '/cv-brallan-hernandez-es.pdf',
  '/robots.txt',
  '/sitemap.xml',
];

const STATIC_ASSET_PREFIXES = ['/assets/', '/icons/', '/screenshots/'];
const STATIC_ASSET_EXTENSIONS =
  /\.(?:pdf|png|jpe?g|gif|webp|avif|svg|ico|css|js|mjs|json|xml|txt|webmanifest|woff2?)$/i;

function isCacheableResponse(response) {
  return Boolean(response && response.ok && response.type !== 'opaque');
}

function isStaticAsset(pathname) {
  return (
    STATIC_ASSET_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    STATIC_ASSET_EXTENSIONS.test(pathname)
  );
}

async function cachePutSafe(request, response) {
  if (!isCacheableResponse(response)) {
    return;
  }
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response.clone());
  } catch (error) {
    console.warn('[sw] Failed to cache response', request.url, error);
  }
}

async function matchCached(request) {
  try {
    return (await caches.match(request)) || null;
  } catch (error) {
    console.warn('[sw] Cache match failed', request.url, error);
    return null;
  }
}

async function handleNavigationRequest(request) {
  try {
    const response = await fetch(request);
    if (isCacheableResponse(response)) {
      await cachePutSafe(request, response);
    }
    return response;
  } catch (error) {
    console.warn('[sw] Navigation request failed, using offline fallback', error);
    const exact = await matchCached(request);
    if (exact) {
      return exact;
    }
    const shell = await matchCached(SPA_SHELL_URL);
    if (shell) {
      return shell;
    }
    const offline = await matchCached(OFFLINE_URL);
    if (offline) {
      return offline;
    }
    return new Response(
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Offline</title></head><body><h1>You are offline</h1></body></html>',
      {
        status: 503,
        statusText: 'Offline',
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      },
    );
  }
}

async function handleAssetRequest(request) {
  const cached = await matchCached(request);
  if (cached) {
    return cached;
  }

  try {
    const response = await fetch(request);
    if (isCacheableResponse(response)) {
      await cachePutSafe(request, response);
    }
    return response;
  } catch (error) {
    console.warn('[sw] Asset request failed', request.url, error);
    const fallback = await matchCached(request);
    if (fallback) {
      return fallback;
    }
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

async function cacheShellAssets(cache) {
  try {
    const shell = await cache.match(SPA_SHELL_URL);
    if (!shell) return;
    const html = await shell.clone().text();
    const assetPaths = new Set();
    const pattern = /(?:src|href)="(\/assets\/[^"]+)"/g;
    let match;
    while ((match = pattern.exec(html)) !== null) {
      assetPaths.add(match[1]);
    }
    await Promise.all(
      [...assetPaths].map(async (path) => {
        try {
          const response = await fetch(path);
          if (isCacheableResponse(response)) {
            await cache.put(path, response);
          }
        } catch (error) {
          console.warn('[sw] Failed to precache shell asset', path, error);
        }
      }),
    );
  } catch (error) {
    console.warn('[sw] Failed to precache shell assets', error);
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cache = await caches.open(CACHE_NAME);
        await Promise.all(
          PRECACHE_URLS.map(async (url) => {
            try {
              await cache.add(url);
            } catch (error) {
              console.warn('[sw] Failed to precache', url, error);
            }
          }),
        );
        await cacheShellAssets(cache);
      } catch (error) {
        console.warn('[sw] Unable to open cache for precaching', error);
      } finally {
        await self.skipWaiting();
      }
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const cacheNames = await caches.keys();
        await Promise.all(
          cacheNames
            .filter((name) => name.startsWith('mrnizzy-') && name !== CACHE_NAME)
            .map((name) => caches.delete(name)),
        );
      } catch (error) {
        console.warn('[sw] Failed to clean old caches', error);
      } finally {
        await self.clients.claim();
      }
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') {
    return;
  }

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  // Ignore cross-origin requests (fonts, CDNs) and the worker itself.
  if (url.origin !== self.location.origin || url.pathname === '/sw.js') {
    return;
  }

  if (isStaticAsset(url.pathname)) {
    event.respondWith(handleAssetRequest(request));
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(handleNavigationRequest(request));
  }
});
