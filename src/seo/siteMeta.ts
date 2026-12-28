import { CONTACT_EMAIL, SOCIAL_ITEMS } from '../data/home';
import {
  PROJECTS,
  PROJECT_CATEGORY_LABELS,
  type Project,
} from '../data/projects';
import {
  localized,
  translate,
  type Language,
  type Localized,
} from '../i18n/types';

export const SITE_ORIGIN = 'https://mrnizzy.pages.dev';
export const SITE_NAME = 'MrNizzy';
export const PERSON_NAME = 'Brallan Hernandez';
export const PERSON_ALTERNATE_NAME = 'MrNizzy';
export const PERSON_EMAIL = CONTACT_EMAIL;
export const PERSON_IMAGE = `${SITE_ORIGIN}/mrnizzy-card.webp`;
export const PERSON_ID = `${SITE_ORIGIN}/#person`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const DEFAULT_SHARE_IMAGE = `${SITE_ORIGIN}/og-image.png`;
export const DEFAULT_SHARE_IMAGE_WIDTH = 1200;
export const DEFAULT_SHARE_IMAGE_HEIGHT = 630;

export const PERSON_SAME_AS: readonly string[] = SOCIAL_ITEMS.map(
  (item) => item.link,
);

/** Verified technologies only; keep additions tied to real project or profile data. */
export const PERSON_KNOWS_ABOUT: readonly string[] = [
  'Angular',
  'TypeScript',
  'NestJS',
  'SQL',
  'PostgreSQL',
  'Kotlin',
  'Jetpack Compose',
  'Python',
  'HTML/CSS',
  'Sass',
  'Git',
  'Linux',
  'Docker',
];

const HOME_DESCRIPTION: Localized<string> = localized(
  'MrNizzy — Systems Engineer building software end to end: Angular interfaces, NestJS APIs, PostgreSQL schemas and Kotlin/Compose Android apps.',
  'MrNizzy — Ingeniero de Sistemas construyendo software de punta a punta: interfaces Angular, APIs NestJS, esquemas PostgreSQL y apps Android en Kotlin/Compose.',
);

const PERSON_JOB_TITLE: Localized<string> = localized(
  'Systems Engineer · Full-Stack Developer',
  'Ingeniero de Sistemas · Desarrollador Full-Stack',
);

const DEFAULT_IMAGE_ALT: Localized<string> = localized(
  'MrNizzy — Brallan Hernandez, Systems Engineer and Full-Stack Developer',
  'MrNizzy — Brallan Hernandez, Ingeniero de Sistemas y Desarrollador Full-Stack',
);

const CASE_STUDY_LABEL: Localized<string> = localized(
  'Case study',
  'Caso de estudio',
);

const ROUTE_COPY = {
  projects: {
    title: localized('Projects | MrNizzy', 'Proyectos | MrNizzy'),
    description: localized(
      'Selected projects and case studies by Brallan Hernandez (MrNizzy) across Angular, NestJS, PostgreSQL, Kotlin and Jetpack Compose.',
      'Proyectos y casos de estudio seleccionados de Brallan Hernandez (MrNizzy) con Angular, NestJS, PostgreSQL, Kotlin y Jetpack Compose.',
    ),
  },
  about: {
    title: localized('About | MrNizzy', 'Sobre mí | MrNizzy'),
    description: localized(
      'Brallan Hernandez (MrNizzy) is a systems engineer, digital creator, frontend developer and writer with 3+ years of experience in Angular, NestJS and SQL databases.',
      'Brallan Hernandez (MrNizzy) es ingeniero de sistemas, creador digital, desarrollador frontend y escritor con más de 3 años de experiencia en Angular, NestJS y bases de datos SQL.',
    ),
  },
  resources: {
    title: localized('Resources | MrNizzy', 'Recursos | MrNizzy'),
    description: localized(
      'Tools, libraries and learning material worth bookmarking for web and Android development, curated by MrNizzy.',
      'Herramientas, librerías y material de aprendizaje que vale la pena guardar para desarrollo web y Android, seleccionados por MrNizzy.',
    ),
  },
  contact: {
    title: localized('Contact | MrNizzy', 'Contacto | MrNizzy'),
    description: localized(
      'Get in touch with Brallan Hernandez (MrNizzy) by email or social channels for projects and questions about Angular, NestJS or Android development.',
      'Contacta a Brallan Hernandez (MrNizzy) por correo o redes sociales para proyectos y preguntas sobre Angular, NestJS o desarrollo Android.',
    ),
  },
  privacy: {
    title: localized('Privacy | MrNizzy', 'Privacidad | MrNizzy'),
    description: localized(
      'How my Android apps handle your data: local storage, permissions and your rights.',
      'Cómo tratan tus datos mis aplicaciones Android: almacenamiento local, permisos y tus derechos.',
    ),
  },
  now: {
    title: localized('Now | MrNizzy', 'Ahora | MrNizzy'),
    description: localized(
      'What Brallan Hernandez (MrNizzy) is focused on now: offline-first Android apps with Kotlin and Jetpack Compose, open-source work and writing.',
      'En qué está enfocado Brallan Hernandez (MrNizzy) ahora: apps Android offline-first con Kotlin y Jetpack Compose, código abierto y escritura.',
    ),
  },
  cv: {
    title: localized('CV | MrNizzy', 'CV | MrNizzy'),
    description: localized(
      'Online CV of Brallan Hernandez (MrNizzy), Systems Engineer · Full-Stack Developer: experience, education, certification, skills, languages and selected projects.',
      'CV en línea de Brallan Hernandez (MrNizzy), Ingeniero de Sistemas · Desarrollador Full-Stack: experiencia, educación, certificación, habilidades, idiomas y proyectos seleccionados.',
    ),
  },
  notFound: {
    title: localized('Page not found | MrNizzy', 'Página no encontrada | MrNizzy'),
    description: localized(
      "That route doesn't exist yet. Go back home or explore the projects.",
      'Esa ruta todavía no existe. Vuelve al inicio o explora los proyectos.',
    ),
  },
} as const;

export type MetadataRouteKind =
  | 'home'
  | 'projects'
  | 'project'
  | 'about'
  | 'resources'
  | 'contact'
  | 'privacy'
  | 'now'
  | 'cv'
  | 'not-found';

export interface OpenGraphMetadata {
  title: string;
  description: string;
  type: 'website' | 'article';
  url: string;
  siteName: string;
  locale: string;
  image: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
}

export interface TwitterMetadata {
  card: 'summary_large_image';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface JsonLdGraph {
  '@context': 'https://schema.org';
  '@graph': Record<string, unknown>[];
}

export interface PageMetadata {
  kind: MetadataRouteKind;
  pathname: string;
  language: Language;
  title: string;
  description: string;
  canonical: string | null;
  robots: string | null;
  image: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
  openGraph: OpenGraphMetadata;
  twitter: TwitterMetadata;
  jsonLd: JsonLdGraph;
}

const OG_LOCALES: Record<Language, string> = {
  en: 'en_US',
  es: 'es_CO',
};

/** Normalizes a pathname for route matching and canonical URL construction. */
export function normalizePathname(pathname: string): string {
  const withoutSuffix = pathname.split(/[?#]/, 1)[0] ?? '';
  const withLeadingSlash = withoutSuffix.startsWith('/')
    ? withoutSuffix
    : `/${withoutSuffix}`;
  const trimmed = withLeadingSlash.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

/** Converts a site-relative path into an absolute URL on the verified origin. */
export function toAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  if (path === '/') return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
}

interface ResolvedRoute {
  kind: MetadataRouteKind;
  pathname: string;
  title: string;
  description: string;
  project?: Project;
}

function findProject(slug: string): Project | undefined {
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {
    decoded = slug;
  }
  return PROJECTS.find((project) => project.slug === decoded);
}

function resolveRoute(pathname: string, language: Language): ResolvedRoute {
  const normalized = normalizePathname(pathname);

  if (normalized === '/') {
    return {
      kind: 'home',
      pathname: normalized,
      title:
        language === 'en'
          ? 'MrNizzy — Systems Engineer'
          : 'MrNizzy — Ingeniero de Sistemas',
      description: translate(HOME_DESCRIPTION, language),
    };
  }

  if (normalized === '/projects') {
    return {
      kind: 'projects',
      pathname: normalized,
      title: translate(ROUTE_COPY.projects.title, language),
      description: translate(ROUTE_COPY.projects.description, language),
    };
  }

  if (normalized.startsWith('/projects/')) {
    const slug = normalized.slice('/projects/'.length);
    if (!slug.includes('/')) {
      const project = findProject(slug);
      if (project) {
        const caseLabel = translate(CASE_STUDY_LABEL, language);
        const description = project.description
          ? translate(project.description, language)
          : translate(project.caseStudy.challenge, language);
        return {
          kind: 'project',
          pathname: normalized,
          title: `${project.title} — ${caseLabel} | ${SITE_NAME}`,
          description,
          project,
        };
      }
    }
  }

  switch (normalized) {
    case '/about':
      return {
        kind: 'about',
        pathname: normalized,
        title: translate(ROUTE_COPY.about.title, language),
        description: translate(ROUTE_COPY.about.description, language),
      };
    case '/resources':
      return {
        kind: 'resources',
        pathname: normalized,
        title: translate(ROUTE_COPY.resources.title, language),
        description: translate(ROUTE_COPY.resources.description, language),
      };
    case '/contact':
      return {
        kind: 'contact',
        pathname: normalized,
        title: translate(ROUTE_COPY.contact.title, language),
        description: translate(ROUTE_COPY.contact.description, language),
      };
    case '/privacy':
      return {
        kind: 'privacy',
        pathname: normalized,
        title: translate(ROUTE_COPY.privacy.title, language),
        description: translate(ROUTE_COPY.privacy.description, language),
      };
    case '/now':
      return {
        kind: 'now',
        pathname: normalized,
        title: translate(ROUTE_COPY.now.title, language),
        description: translate(ROUTE_COPY.now.description, language),
      };
    case '/cv':
      return {
        kind: 'cv',
        pathname: normalized,
        title: translate(ROUTE_COPY.cv.title, language),
        description: translate(ROUTE_COPY.cv.description, language),
      };
    default:
      return {
        kind: 'not-found',
        pathname: normalized,
        title: translate(ROUTE_COPY.notFound.title, language),
        description: translate(ROUTE_COPY.notFound.description, language),
      };
  }
}

function buildJsonLd(
  route: ResolvedRoute,
  language: Language,
  canonical: string | null,
  title: string,
  description: string,
  imageUrl: string,
): JsonLdGraph {
  const person = {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON_NAME,
    alternateName: PERSON_ALTERNATE_NAME,
    url: `${SITE_ORIGIN}/`,
    image: PERSON_IMAGE,
    email: PERSON_EMAIL,
    jobTitle: translate(PERSON_JOB_TITLE, language),
    sameAs: [...PERSON_SAME_AS],
    knowsAbout: [...PERSON_KNOWS_ABOUT],
  };

  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: SITE_NAME,
    alternateName: PERSON_NAME,
    url: `${SITE_ORIGIN}/`,
    description: translate(HOME_DESCRIPTION, language),
    inLanguage: language,
    publisher: { '@id': PERSON_ID },
  };

  const graph: Record<string, unknown>[] = [person, website];

  if (route.kind !== 'not-found' && canonical) {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      name: title,
      description,
      url: canonical,
      inLanguage: language,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': PERSON_ID },
    });

    if (route.project) {
      const project = route.project;
      const projectDescription = project.description
        ? translate(project.description, language)
        : translate(project.caseStudy.challenge, language);
      const keywords = (project.tags ?? []).map((tag) => translate(tag, language));
      const genres = (project.categories ?? []).map((category) =>
        translate(PROJECT_CATEGORY_LABELS[category], language),
      );

      graph.push({
        '@type': 'CreativeWork',
        '@id': `${canonical}#project`,
        name: project.title,
        description: projectDescription,
        url: canonical,
        image: imageUrl,
        author: { '@id': PERSON_ID },
        inLanguage: language,
        keywords,
        genre: genres,
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

/** Pure metadata resolution for a pathname and language. */
export function resolvePageMetadata(
  pathname: string,
  language: Language,
): PageMetadata {
  const route = resolveRoute(pathname, language);
  const isKnown = route.kind !== 'not-found';
  const canonical = isKnown
    ? route.pathname === '/'
      ? `${SITE_ORIGIN}/`
      : `${SITE_ORIGIN}${route.pathname}`
    : null;
  const pageUrl =
    canonical ??
    (route.pathname === '/'
      ? `${SITE_ORIGIN}/`
      : `${SITE_ORIGIN}${route.pathname}`);

  const project = route.project;
  const imageUrl = project
    ? toAbsoluteUrl(project.images[0])
    : DEFAULT_SHARE_IMAGE;
  const imageAlt = project
    ? translate(
        localized(
          `Screenshot of ${project.title}`,
          `Captura de pantalla de ${project.title}`,
        ),
        language,
      )
    : translate(DEFAULT_IMAGE_ALT, language);
  const imageWidth = project ? undefined : DEFAULT_SHARE_IMAGE_WIDTH;
  const imageHeight = project ? undefined : DEFAULT_SHARE_IMAGE_HEIGHT;
  const locale = OG_LOCALES[language];
  const ogType = project ? 'article' : 'website';

  return {
    kind: route.kind,
    pathname: route.pathname,
    language,
    title: route.title,
    description: route.description,
    canonical,
    robots: isKnown ? null : 'noindex',
    image: {
      url: imageUrl,
      alt: imageAlt,
      ...(imageWidth ? { width: imageWidth } : {}),
      ...(imageHeight ? { height: imageHeight } : {}),
    },
    openGraph: {
      title: route.title,
      description: route.description,
      type: ogType,
      url: pageUrl,
      siteName: SITE_NAME,
      locale,
      image: imageUrl,
      imageAlt,
      ...(imageWidth ? { imageWidth } : {}),
      ...(imageHeight ? { imageHeight } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: route.title,
      description: route.description,
      image: imageUrl,
      imageAlt,
    },
    jsonLd: buildJsonLd(
      route,
      language,
      canonical,
      route.title,
      route.description,
      imageUrl,
    ),
  };
}

const MANAGEABLE_SELECTOR = [
  'title',
  'meta[name="description"]',
  'meta[name="robots"]',
  'meta[property^="og:"]',
  'meta[name^="twitter:"]',
  'link[rel="canonical"]',
  'script[type="application/ld+json"]',
].join(', ');

function setMeta(
  doc: Document,
  attribute: 'name' | 'property',
  key: string,
  value: string | null,
): void {
  const selector = `meta[${attribute}="${key}"]`;
  const existing = Array.from(
    doc.head.querySelectorAll<HTMLMetaElement>(selector),
  );

  if (value === null) {
    for (const element of existing) element.remove();
    return;
  }

  const [first, ...duplicates] = existing;
  for (const duplicate of duplicates) duplicate.remove();

  if (first) {
    first.setAttribute('content', value);
    return;
  }

  const meta = doc.createElement('meta');
  meta.setAttribute(attribute, key);
  meta.setAttribute('content', value);
  doc.head.appendChild(meta);
}

function setCanonical(doc: Document, href: string | null): void {
  const existing = Array.from(
    doc.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'),
  );

  if (href === null) {
    for (const element of existing) element.remove();
    return;
  }

  const [first, ...duplicates] = existing;
  for (const duplicate of duplicates) duplicate.remove();

  if (first) {
    first.setAttribute('href', href);
    return;
  }

  const link = doc.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  doc.head.appendChild(link);
}

function setJsonLd(doc: Document, jsonLd: JsonLdGraph): void {
  const scripts = Array.from(
    doc.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
  );
  const [first, ...duplicates] = scripts;
  for (const duplicate of duplicates) duplicate.remove();

  const script = first ?? doc.createElement('script');
  if (!first) {
    script.setAttribute('type', 'application/ld+json');
    script.id = 'site-jsonld';
    doc.head.appendChild(script);
  }
  script.id = 'site-jsonld';
  script.textContent = JSON.stringify(jsonLd);
}

/**
 * Applies page metadata to the document, updating existing tags in place and
 * removing stale optional tags. Returns a cleanup function for unmounting.
 */
export function applyPageMetadata(
  metadata: PageMetadata,
  doc: Document = document,
): () => void {
  doc.title = metadata.title;

  setMeta(doc, 'name', 'description', metadata.description);
  setMeta(doc, 'name', 'robots', metadata.robots);
  setCanonical(doc, metadata.canonical);

  setMeta(doc, 'property', 'og:title', metadata.openGraph.title);
  setMeta(doc, 'property', 'og:description', metadata.openGraph.description);
  setMeta(doc, 'property', 'og:type', metadata.openGraph.type);
  setMeta(doc, 'property', 'og:url', metadata.openGraph.url);
  setMeta(doc, 'property', 'og:site_name', metadata.openGraph.siteName);
  setMeta(doc, 'property', 'og:locale', metadata.openGraph.locale);
  setMeta(doc, 'property', 'og:image', metadata.openGraph.image);
  setMeta(doc, 'property', 'og:image:alt', metadata.openGraph.imageAlt);
  setMeta(
    doc,
    'property',
    'og:image:width',
    metadata.openGraph.imageWidth ? String(metadata.openGraph.imageWidth) : null,
  );
  setMeta(
    doc,
    'property',
    'og:image:height',
    metadata.openGraph.imageHeight
      ? String(metadata.openGraph.imageHeight)
      : null,
  );

  setMeta(doc, 'name', 'twitter:card', metadata.twitter.card);
  setMeta(doc, 'name', 'twitter:title', metadata.twitter.title);
  setMeta(doc, 'name', 'twitter:description', metadata.twitter.description);
  setMeta(doc, 'name', 'twitter:image', metadata.twitter.image);
  setMeta(doc, 'name', 'twitter:image:alt', metadata.twitter.imageAlt);

  setJsonLd(doc, metadata.jsonLd);

  return () => {
    for (const element of doc.head.querySelectorAll(MANAGEABLE_SELECTOR)) {
      element.remove();
    }
  };
}
