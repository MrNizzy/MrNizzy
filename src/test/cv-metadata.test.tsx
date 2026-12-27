import { fireEvent, render, screen } from '@testing-library/react';
import indexHtml from '../../index.html?raw';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { getCvPath } from '../data/documents';
import { PROJECTS } from '../data/projects';
import { LanguageProvider, localized, useI18n } from '../i18n';
import { RouteMetadata } from '../seo/RouteMetadata';
import {
  DEFAULT_SHARE_IMAGE,
  PERSON_ID,
  SITE_ORIGIN,
  WEBSITE_ID,
  applyPageMetadata,
  resolvePageMetadata,
  type PageMetadata,
} from '../seo/siteMeta';

const MANAGED_HEAD_SELECTOR = [
  'title',
  'meta[name="description"]',
  'meta[name="robots"]',
  'meta[property^="og:"]',
  'meta[name^="twitter:"]',
  'link[rel="canonical"]',
  'script[type="application/ld+json"]',
].join(', ');

function resetDocumentHead() {
  document.head.innerHTML = '';
  document.title = '';
}

function domSnapshot() {
  return {
    title: document.title,
    description:
      document
        .querySelector('meta[name="description"]')
        ?.getAttribute('content') ?? null,
    canonical:
      document.querySelector('link[rel="canonical"]')?.getAttribute('href') ??
      null,
    robots:
      document.querySelector('meta[name="robots"]')?.getAttribute('content') ??
      null,
    ogTitle:
      document
        .querySelector('meta[property="og:title"]')
        ?.getAttribute('content') ?? null,
    ogLocale:
      document
        .querySelector('meta[property="og:locale"]')
        ?.getAttribute('content') ?? null,
    twitterTitle:
      document
        .querySelector('meta[name="twitter:title"]')
        ?.getAttribute('content') ?? null,
    jsonLd: document.querySelectorAll('script[type="application/ld+json"]')
      .length,
  };
}

function graphTypes(meta: PageMetadata) {
  return meta.jsonLd['@graph'].map((node) => node['@type']);
}

function graphNode(meta: PageMetadata, type: string) {
  return meta.jsonLd['@graph'].find((node) => node['@type'] === type);
}

function Harness() {
  const { setLanguage } = useI18n();
  const navigate = useNavigate();

  return (
    <>
      <RouteMetadata />
      <button type="button" onClick={() => setLanguage('es')}>
        switch-es
      </button>
      <button type="button" onClick={() => navigate('/about')}>
        go-about
      </button>
      <button type="button" onClick={() => navigate('/missing')}>
        go-missing
      </button>
      <button type="button" onClick={() => navigate('/')}>
        go-home
      </button>
    </>
  );
}

afterEach(() => {
  resetDocumentHead();
  window.localStorage.clear();
  document.documentElement.lang = '';
});

describe('CV document paths', () => {
  it('returns the language-matching CV PDF path', () => {
    expect(getCvPath('en')).toBe('/cv-brallan-hernandez.pdf');
    expect(getCvPath('es')).toBe('/cv-brallan-hernandez-es.pdf');
  });
});

describe('pure route metadata', () => {
  it('resolves localized metadata for every known route and language', () => {
    const paths = [
      '/',
      '/projects',
      ...PROJECTS.map((project) => `/projects/${project.slug}`),
      '/about',
      '/resources',
      '/contact',
      '/privacy',
    ];

    for (const path of paths) {
      for (const language of ['en', 'es'] as const) {
        const meta = resolvePageMetadata(path, language);
        const isCaseStudy = path.startsWith('/projects/') && path !== '/projects';
        const project = isCaseStudy
          ? PROJECTS.find((item) => `/projects/${item.slug}` === path)!
          : undefined;
        const locale = language === 'en' ? 'en_US' : 'es_CO';

        expect(meta.kind).not.toBe('not-found');
        expect(meta.title.trim().length).toBeGreaterThan(0);
        expect(meta.description.trim().length).toBeGreaterThan(0);
        expect(meta.robots).toBeNull();
        expect(meta.canonical).toBe(
          path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`,
        );
        expect(meta.openGraph.url).toBe(meta.canonical);
        expect(meta.openGraph.type).toBe(isCaseStudy ? 'article' : 'website');
        expect(meta.openGraph.locale).toBe(locale);
        expect(meta.openGraph.siteName).toBe('MrNizzy');
        expect(meta.openGraph.title).toBe(meta.title);
        expect(meta.openGraph.description).toBe(meta.description);
        expect(meta.twitter.card).toBe('summary_large_image');
        expect(meta.twitter.title).toBe(meta.title);
        expect(meta.twitter.description).toBe(meta.description);
        expect(meta.twitter.image).toBe(meta.openGraph.image);
        expect(meta.twitter.imageAlt).toBe(meta.openGraph.imageAlt);

        if (project) {
          const image = `${SITE_ORIGIN}${project.images[0]}`;
          expect(meta.openGraph.image).toBe(image);
          expect(meta.openGraph.imageWidth).toBeUndefined();
          expect(meta.openGraph.imageHeight).toBeUndefined();
        } else {
          expect(meta.openGraph.image).toBe(DEFAULT_SHARE_IMAGE);
          expect(meta.openGraph.imageWidth).toBe(1200);
          expect(meta.openGraph.imageHeight).toBe(630);
        }
      }
    }
  });

  it('localizes home, static route titles and 404 copy', () => {
    expect(resolvePageMetadata('/', 'en')).toMatchObject({
      title: 'MrNizzy — Systems Engineer',
      description:
        'MrNizzy — Systems Engineer building software end to end: Angular interfaces, NestJS APIs, PostgreSQL schemas and Kotlin/Compose Android apps.',
      canonical: 'https://mrnizzy.pages.dev/',
    });
    expect(resolvePageMetadata('/', 'es')).toMatchObject({
      title: 'MrNizzy — Ingeniero de Sistemas',
      canonical: 'https://mrnizzy.pages.dev/',
    });

    expect(resolvePageMetadata('/projects', 'en').title).toBe(
      'Projects | MrNizzy',
    );
    expect(resolvePageMetadata('/projects', 'es').title).toBe(
      'Proyectos | MrNizzy',
    );
    expect(resolvePageMetadata('/about', 'en').title).toBe('About | MrNizzy');
    expect(resolvePageMetadata('/about', 'es').title).toBe(
      'Sobre mí | MrNizzy',
    );
    expect(resolvePageMetadata('/resources', 'en').title).toBe(
      'Resources | MrNizzy',
    );
    expect(resolvePageMetadata('/resources', 'es').title).toBe(
      'Recursos | MrNizzy',
    );
    expect(resolvePageMetadata('/contact', 'en').title).toBe(
      'Contact | MrNizzy',
    );
    expect(resolvePageMetadata('/contact', 'es').title).toBe(
      'Contacto | MrNizzy',
    );
    expect(resolvePageMetadata('/privacy', 'en').title).toBe(
      'Privacy | MrNizzy',
    );
    expect(resolvePageMetadata('/privacy', 'es').title).toBe(
      'Privacidad | MrNizzy',
    );

    expect(resolvePageMetadata('/missing', 'en')).toMatchObject({
      kind: 'not-found',
      title: 'Page not found | MrNizzy',
      description:
        "That route doesn't exist yet. Go back home or explore the projects.",
      canonical: null,
      robots: 'noindex',
      openGraph: { type: 'website', locale: 'en_US' },
    });
    expect(resolvePageMetadata('/projects/not-a-project', 'es')).toMatchObject({
      kind: 'not-found',
      title: 'Página no encontrada | MrNizzy',
      description:
        'Esa ruta todavía no existe. Vuelve al inicio o explora los proyectos.',
      canonical: null,
      robots: 'noindex',
      openGraph: { locale: 'es_CO' },
    });
  });

  it('resolves localized case study title, description and absolute project image', () => {
    const project = PROJECTS.find((item) => item.slug === 'sprintaria')!;
    const en = resolvePageMetadata('/projects/sprintaria', 'en');
    const es = resolvePageMetadata('/projects/sprintaria', 'es');

    expect(en).toMatchObject({
      kind: 'project',
      title: 'Sprintaria — Case study | MrNizzy',
      description: project.description!.en,
      canonical: 'https://mrnizzy.pages.dev/projects/sprintaria',
      openGraph: {
        type: 'article',
        locale: 'en_US',
        image: 'https://mrnizzy.pages.dev/screenshots/Sprintaria-banner.webp',
        imageAlt: 'Screenshot of Sprintaria',
      },
    });
    expect(es).toMatchObject({
      kind: 'project',
      title: 'Sprintaria — Caso de estudio | MrNizzy',
      description: project.description!.es,
      canonical: 'https://mrnizzy.pages.dev/projects/sprintaria',
      openGraph: {
        type: 'article',
        locale: 'es_CO',
        image: 'https://mrnizzy.pages.dev/screenshots/Sprintaria-banner.webp',
        imageAlt: 'Captura de pantalla de Sprintaria',
      },
    });
  });

  it('builds the JSON-LD graph with Person, WebSite, WebPage and CreativeWork', () => {
    const homeEn = resolvePageMetadata('/', 'en');
    expect(graphTypes(homeEn)).toEqual(['Person', 'WebSite', 'WebPage']);

    const personEn = graphNode(homeEn, 'Person')!;
    expect(personEn).toMatchObject({
      '@id': PERSON_ID,
      name: 'Brallan Hernandez',
      alternateName: 'MrNizzy',
      url: 'https://mrnizzy.pages.dev/',
      image: 'https://mrnizzy.pages.dev/mrnizzy-card.webp',
      jobTitle: 'Systems Engineer · Full-Stack Developer',
      email: 'mr.nizzy@proton.me',
      sameAs: [
        'https://github.com/MrNizzy',
        'https://www.linkedin.com/in/mrnizzy/',
      ],
    });
    expect(personEn.knowsAbout).toEqual(
      expect.arrayContaining([
        'Angular',
        'TypeScript',
        'NestJS',
        'PostgreSQL',
        'Kotlin',
        'Jetpack Compose',
      ]),
    );
    expect(personEn.knowsAbout).not.toEqual(
      expect.arrayContaining(['Rust', 'Swift', 'Kubernetes']),
    );

    const personEs = graphNode(resolvePageMetadata('/about', 'es'), 'Person')!;
    expect(personEs.jobTitle).toBe(
      'Ingeniero de Sistemas · Desarrollador Full-Stack',
    );

    const website = graphNode(homeEn, 'WebSite')!;
    expect(website).toMatchObject({
      '@id': WEBSITE_ID,
      name: 'MrNizzy',
      url: 'https://mrnizzy.pages.dev/',
    });

    const project = PROJECTS.find((item) => item.slug === 'repos-trackr')!;
    const caseStudy = resolvePageMetadata('/projects/repos-trackr', 'es');
    expect(graphTypes(caseStudy)).toEqual([
      'Person',
      'WebSite',
      'WebPage',
      'CreativeWork',
    ]);
    const creativeWork = graphNode(caseStudy, 'CreativeWork')!;
    expect(creativeWork).toMatchObject({
      name: project.title,
      description: project.description!.es,
      url: 'https://mrnizzy.pages.dev/projects/repos-trackr',
      image: `https://mrnizzy.pages.dev${project.images[0]}`,
      author: { '@id': PERSON_ID },
      keywords: project.tags!.map((tag) => tag.es),
      genre: ['Web', 'Código abierto'],
    });

    const notFound = resolvePageMetadata('/missing', 'en');
    expect(graphTypes(notFound)).toEqual(['Person', 'WebSite']);
  });
});

describe('DOM metadata application', () => {
  it('applies, updates, cleans up tags idempotently and handles 404 noindex', () => {
    const homeEn = resolvePageMetadata('/', 'en');
    const cleanup = applyPageMetadata(homeEn);
    applyPageMetadata(homeEn);

    expect(domSnapshot()).toMatchObject({
      title: 'MrNizzy — Systems Engineer',
      description: homeEn.description,
      canonical: 'https://mrnizzy.pages.dev/',
      robots: null,
      ogTitle: homeEn.title,
      ogLocale: 'en_US',
      twitterTitle: homeEn.title,
      jsonLd: 1,
    });
    expect(
      document
        .querySelector('meta[property="og:image:width"]')
        ?.getAttribute('content'),
    ).toBe('1200');
    expect(
      document
        .querySelector('meta[property="og:image:height"]')
        ?.getAttribute('content'),
    ).toBe('630');
    expect(
      document.querySelectorAll('link[rel="canonical"]'),
    ).toHaveLength(1);

    const projectEs = resolvePageMetadata('/projects/sprintaria', 'es');
    applyPageMetadata(projectEs);

    expect(domSnapshot()).toMatchObject({
      title: 'Sprintaria — Caso de estudio | MrNizzy',
      description: projectEs.description,
      canonical: 'https://mrnizzy.pages.dev/projects/sprintaria',
      robots: null,
      ogTitle: projectEs.title,
      ogLocale: 'es_CO',
      twitterTitle: projectEs.title,
      jsonLd: 1,
    });
    expect(
      document.querySelector('meta[property="og:image:width"]'),
    ).toBeNull();
    expect(
      document.querySelector('meta[property="og:image:height"]'),
    ).toBeNull();
    expect(
      document
        .querySelector('meta[property="og:type"]')
        ?.getAttribute('content'),
    ).toBe('article');
    expect(
      document
        .querySelector('meta[property="og:image"]')
        ?.getAttribute('content'),
    ).toBe('https://mrnizzy.pages.dev/screenshots/Sprintaria-banner.webp');
    expect(
      document.querySelectorAll('meta[property^="og:"]'),
    ).toHaveLength(8);
    expect(
      document.querySelectorAll('meta[name^="twitter:"]'),
    ).toHaveLength(5);

    applyPageMetadata(resolvePageMetadata('/missing', 'en'));
    expect(domSnapshot()).toMatchObject({
      title: 'Page not found | MrNizzy',
      canonical: null,
      robots: 'noindex',
      ogLocale: 'en_US',
      jsonLd: 1,
    });

    applyPageMetadata(resolvePageMetadata('/about', 'en'));
    expect(domSnapshot()).toMatchObject({
      title: 'About | MrNizzy',
      canonical: 'https://mrnizzy.pages.dev/about',
      robots: null,
      jsonLd: 1,
    });

    cleanup();
    expect(
      document.querySelectorAll(MANAGED_HEAD_SELECTOR),
    ).toHaveLength(0);
  });
});

describe('RouteMetadata component', () => {
  it('updates metadata live on language and route changes', () => {
    render(
      <LanguageProvider>
        <MemoryRouter initialEntries={['/']}>
          <Harness />
        </MemoryRouter>
      </LanguageProvider>,
    );

    expect(domSnapshot()).toMatchObject({
      title: 'MrNizzy — Systems Engineer',
      canonical: 'https://mrnizzy.pages.dev/',
      ogLocale: 'en_US',
      robots: null,
      jsonLd: 1,
    });

    fireEvent.click(screen.getByRole('button', { name: 'switch-es' }));
    expect(domSnapshot()).toMatchObject({
      title: 'MrNizzy — Ingeniero de Sistemas',
      canonical: 'https://mrnizzy.pages.dev/',
      ogLocale: 'es_CO',
      robots: null,
    });

    fireEvent.click(screen.getByRole('button', { name: 'go-about' }));
    expect(domSnapshot()).toMatchObject({
      title: 'Sobre mí | MrNizzy',
      canonical: 'https://mrnizzy.pages.dev/about',
      ogLocale: 'es_CO',
      robots: null,
    });

    fireEvent.click(screen.getByRole('button', { name: 'go-missing' }));
    expect(domSnapshot()).toMatchObject({
      title: 'Página no encontrada | MrNizzy',
      canonical: null,
      robots: 'noindex',
      ogLocale: 'es_CO',
      jsonLd: 1,
    });

    fireEvent.click(screen.getByRole('button', { name: 'go-home' }));
    expect(domSnapshot()).toMatchObject({
      title: 'MrNizzy — Ingeniero de Sistemas',
      canonical: 'https://mrnizzy.pages.dev/',
      robots: null,
      jsonLd: 1,
    });
  });
});

describe('static index.html fallback metadata', () => {
  it('ships default title, description, Open Graph and Twitter tags without a static canonical', () => {
    const html = indexHtml;

    expect(html).toContain('<title>MrNizzy — Systems Engineer</title>');
    expect(html).toContain(
      'MrNizzy — Systems Engineer building software end to end: Angular interfaces, NestJS APIs, PostgreSQL schemas and Kotlin/Compose Android apps.',
    );
    expect(html).toContain('property="og:title"');
    expect(html).toContain('property="og:image"');
    expect(html).toContain('content="https://mrnizzy.pages.dev/og-image.png"');
    expect(html).toContain('property="og:url"');
    expect(html).toContain('content="https://mrnizzy.pages.dev/"');
    expect(html).toContain('name="twitter:card"');
    expect(html).toContain('content="summary_large_image"');
    expect(html).toContain('name="theme-color"');
    expect(html).not.toContain('rel="canonical"');
  });
});

describe('download CV labels', () => {
  it('exposes localized download label', () => {
    expect(localized('Download CV', 'Descargar CV')).toEqual({
      en: 'Download CV',
      es: 'Descargar CV',
    });
  });
});
