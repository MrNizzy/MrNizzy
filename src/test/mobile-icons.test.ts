import { describe, expect, it } from 'vitest';
import indexHtml from '../../index.html?raw';
import manifestRaw from '../../public/site.webmanifest?raw';

describe('mobile and search-engine icons', () => {
  it('declares favicon, Apple touch icon and manifest links in index.html', () => {
    expect(indexHtml).toContain('<link rel="icon" href="/favicon.ico" sizes="any" />');
    expect(indexHtml).toContain('href="/favicon-16x16.png"');
    expect(indexHtml).toContain('href="/favicon-32x32.png"');
    expect(indexHtml).toContain('sizes="192x192" href="/favicon.png"');
    expect(indexHtml).toContain('rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png"');
    expect(indexHtml).toContain('<link rel="manifest" href="/site.webmanifest" />');
  });

  it('declares mobile browser theme and standalone metadata', () => {
    expect(indexHtml).toContain('<meta name="color-scheme" content="light dark" />');
    expect(indexHtml).toContain('<meta name="theme-color" content="#0a0a0f" />');
    expect(indexHtml).toContain('<meta name="mobile-web-app-capable" content="yes" />');
    expect(indexHtml).toContain('<meta name="apple-mobile-web-app-capable" content="yes" />');
    expect(indexHtml).toContain('<meta name="apple-mobile-web-app-title" content="MrNizzy" />');
    expect(indexHtml).toContain('<meta name="apple-mobile-web-app-status-bar-style" content="default" />');
  });

  it('ships a valid web app manifest with 192/512 icons and brand colors', () => {
    const manifest = JSON.parse(manifestRaw) as {
      name: string;
      short_name: string;
      start_url: string;
      display: string;
      theme_color: string;
      background_color: string;
      icons: Array<{ src: string; sizes: string; type: string; purpose?: string }>;
    };

    expect(manifest.name).toBe('MrNizzy — Portfolio');
    expect(manifest.short_name).toBe('MrNizzy');
    expect(manifest.start_url).toBe('/');
    expect(manifest.display).toBe('standalone');
    expect(manifest.theme_color).toBe('#0a0a0f');
    expect(manifest.background_color).toBe('#0a0a0f');
    expect(manifest.icons).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }),
        expect.objectContaining({ src: '/icon-512.png', sizes: '512x512', type: 'image/png' }),
      ]),
    );
    expect(manifest.icons.some((icon) => icon.purpose?.includes('maskable'))).toBe(true);
  });
});
