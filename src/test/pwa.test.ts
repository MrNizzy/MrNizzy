import { describe, expect, it } from 'vitest';
import offlinePageSource from '../../public/offline.html?raw';
import manifestSource from '../../public/site.webmanifest?raw';
import serviceWorkerSource from '../../public/sw.js?raw';
import mainSource from '../main.tsx?raw';

describe('service worker', () => {
  it('uses a versioned cache and precaches the app shell, offline page and CV PDFs', () => {
    expect(serviceWorkerSource).toMatch(/const CACHE_NAME = 'mrnizzy-static-v\d+'/);

    const precachedUrls = [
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

    for (const url of precachedUrls) {
      expect(serviceWorkerSource).toContain(`'${url}'`);
    }
    expect(serviceWorkerSource).toMatch(/cache\.add\(/);
  });

  it('registers install, activate and fetch handlers', () => {
    expect(serviceWorkerSource).toContain("addEventListener('install'");
    expect(serviceWorkerSource).toContain("addEventListener('activate'");
    expect(serviceWorkerSource).toContain("addEventListener('fetch'");
    expect(serviceWorkerSource).toContain('self.skipWaiting()');
    expect(serviceWorkerSource).toContain('self.clients.claim()');
  });

  it('cleans up old versioned caches on activate', () => {
    expect(serviceWorkerSource).toContain('caches.keys()');
    expect(serviceWorkerSource).toMatch(/name !== CACHE_NAME/);
    expect(serviceWorkerSource).toMatch(/caches\.delete\(/);
  });

  it('ignores non-GET, cross-origin and service worker requests', () => {
    expect(serviceWorkerSource).toMatch(/request\.method !== 'GET'/);
    expect(serviceWorkerSource).toMatch(/url\.origin !== self\.location\.origin/);
    expect(serviceWorkerSource).toMatch(/url\.pathname === '\/sw\.js'/);
  });

  it('uses network-first navigation with cached shell then offline fallback', () => {
    expect(serviceWorkerSource).toMatch(/request\.mode === 'navigate'/);
    expect(serviceWorkerSource).toMatch(/const shell = await matchCached\(SPA_SHELL_URL\)/);
    expect(serviceWorkerSource).toMatch(/const offline = await matchCached\(OFFLINE_URL\)/);
    expect(serviceWorkerSource.indexOf('matchCached(SPA_SHELL_URL)')).toBeLessThan(
      serviceWorkerSource.indexOf('matchCached(OFFLINE_URL)'),
    );
  });

  it('uses cache-first for static assets and never caches failed or opaque responses', () => {
    expect(serviceWorkerSource).toContain("'/assets/'");
    expect(serviceWorkerSource).toContain("'/icons/'");
    expect(serviceWorkerSource).toContain("'/screenshots/'");
    expect(serviceWorkerSource).toMatch(/pdf\|png\|jpe\?g/);
    expect(serviceWorkerSource).toMatch(/response\.ok/);
    expect(serviceWorkerSource).toMatch(/response\.type !== 'opaque'/);
    expect(serviceWorkerSource).toMatch(/handleAssetRequest/);
  });

  it('only registers the service worker on window load in production', () => {
    expect(mainSource).toMatch(
      /if \('serviceWorker' in navigator && import\.meta\.env\.PROD\)/,
    );
    expect(mainSource).toContain("window.addEventListener('load'");
    expect(mainSource).toContain("navigator.serviceWorker.register('/sw.js')");
    expect(mainSource).toMatch(/\.catch\(\(\) => \{\}\)/);
  });
});

describe('offline page', () => {
  it('is a self-contained branded fallback with bilingual copy and a retry button', () => {
    expect(offlinePageSource).toContain("You're offline");
    expect(offlinePageSource).toContain('Sin conexión');
    expect(offlinePageSource).toMatch(/Pages you've already visited/);
    expect(offlinePageSource).toMatch(/páginas que ya visitaste/);
    expect(offlinePageSource).toContain('CV PDFs');
    expect(offlinePageSource).toMatch(/<style>/);
    expect(offlinePageSource).toContain('/favicon.png');
    expect(offlinePageSource).not.toContain('id="root"');
    expect(offlinePageSource).not.toMatch(/<script[^>]+src=/);
    expect(offlinePageSource).toMatch(/<button[^>]*type="button"/);
    expect(offlinePageSource).toContain('window.location.reload()');
    expect(offlinePageSource).toContain('viewport');
    expect(offlinePageSource).toMatch(/@media \(max-width:/);
  });
});

describe('web manifest', () => {
  it('declares standalone display and installable icons', () => {
    const manifest = JSON.parse(manifestSource) as {
      display?: string;
      start_url?: string;
      scope?: string;
      icons?: Array<{ src: string; sizes: string; type: string; purpose?: string }>;
    };

    expect(manifest.display).toBe('standalone');
    expect(manifest.start_url).toBe('/');
    expect(manifest.scope).toBe('/');

    const icons = manifest.icons ?? [];
    expect(
      icons.some(
        (icon) => icon.src === '/icon-192.png' && icon.sizes === '192x192',
      ),
    ).toBe(true);
    expect(
      icons.some(
        (icon) => icon.src === '/icon-512.png' && icon.sizes === '512x512',
      ),
    ).toBe(true);
    expect(icons.some((icon) => icon.purpose === 'maskable')).toBe(true);
  });
});
