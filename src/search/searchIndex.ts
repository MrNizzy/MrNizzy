import { PROJECTS, PROJECT_CATEGORY_LABELS } from '../data/projects';
import {
  RESOURCES,
  RESOURCE_CATEGORY_LABELS,
  RESOURCE_TYPE_LABELS,
} from '../data/resources';
import {
  localized,
  translate,
  type Language,
  type Localized,
} from '../i18n/types';

export type SearchGroupId = 'pages' | 'projects' | 'resources';

export interface SearchResult {
  id: string;
  group: SearchGroupId;
  title: string;
  subtitle: string;
  href: string;
  external: boolean;
}

export interface SearchGroup {
  id: SearchGroupId;
  label: string;
  results: SearchResult[];
}

export interface SearchDocument extends SearchResult {
  keywords: readonly string[];
}

interface StaticPageDefinition {
  id: string;
  href: string;
  title: Localized<string>;
  description: Localized<string>;
  keywords: Localized<readonly string[]>;
}

export const SEARCH_GROUP_LABELS: Record<SearchGroupId, Localized<string>> = {
  pages: localized('Pages', 'Páginas'),
  projects: localized('Projects', 'Proyectos'),
  resources: localized('Resources', 'Recursos'),
};

export const EMPTY_QUERY_LABEL = localized('Jump to', 'Ir a');

export const SEARCH_GROUP_ORDER: readonly SearchGroupId[] = [
  'pages',
  'projects',
  'resources',
];

export const MAX_RESULTS_PER_GROUP = 5;
export const MAX_TOTAL_RESULTS = 12;

const STATIC_PAGES: readonly StaticPageDefinition[] = [
  {
    id: 'page-home',
    href: '/',
    title: localized('Home', 'Inicio'),
    description: localized(
      'Introduction, featured work and highlights.',
      'Presentación, trabajo destacado y lo más relevante.',
    ),
    keywords: localized(
      ['home', 'start', 'hero', 'intro'],
      ['inicio', 'portada', 'presentación', 'intro'],
    ),
  },
  {
    id: 'page-projects',
    href: '/projects',
    title: localized('Projects', 'Proyectos'),
    description: localized(
      'Selected projects and case studies.',
      'Proyectos seleccionados y casos de estudio.',
    ),
    keywords: localized(
      ['projects', 'portfolio', 'case studies', 'work'],
      ['proyectos', 'portafolio', 'casos de estudio', 'trabajo'],
    ),
  },
  {
    id: 'page-about',
    href: '/about',
    title: localized('About', 'Sobre mí'),
    description: localized(
      'Experience, skills, stack and background.',
      'Experiencia, habilidades, stack y trayectoria.',
    ),
    keywords: localized(
      ['about', 'bio', 'experience', 'skills', 'cv'],
      ['sobre mí', 'biografía', 'experiencia', 'habilidades', 'cv'],
    ),
  },
  {
    id: 'page-resources',
    href: '/resources',
    title: localized('Resources', 'Recursos'),
    description: localized(
      'Tools, libraries and learning material worth bookmarking.',
      'Herramientas, librerías y material de aprendizaje que vale la pena guardar.',
    ),
    keywords: localized(
      ['resources', 'tools', 'libraries', 'learning', 'bookmarks'],
      ['recursos', 'herramientas', 'librerías', 'aprendizaje', 'marcadores'],
    ),
  },
  {
    id: 'page-contact',
    href: '/contact',
    title: localized('Contact', 'Contacto'),
    description: localized(
      'Get in touch by email or social links.',
      'Ponte en contacto por correo o redes sociales.',
    ),
    keywords: localized(
      ['contact', 'email', 'social', 'message'],
      ['contacto', 'correo', 'redes', 'mensaje'],
    ),
  },
  {
    id: 'page-privacy',
    href: '/privacy',
    title: localized('Privacy', 'Privacidad'),
    description: localized(
      'Privacy policy and data practices.',
      'Política de privacidad y tratamiento de datos.',
    ),
    keywords: localized(
      ['privacy', 'policy', 'data', 'cookies'],
      ['privacidad', 'política', 'datos', 'cookies'],
    ),
  },
];

const PROJECT_EXTRA_TERMS: readonly Localized<string>[] = [
  localized('project', 'proyecto'),
  localized('case study', 'caso de estudio'),
];

const RESOURCE_EXTRA_TERMS: readonly Localized<string>[] = [
  localized('resource', 'recurso'),
];

export function normalizeSearchText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeQuery(query: string): string[] {
  const normalized = normalizeSearchText(query);
  return normalized ? normalized.split(' ') : [];
}

const indexCache = new Map<Language, SearchDocument[]>();

export function buildSearchIndex(language: Language): SearchDocument[] {
  const cached = indexCache.get(language);
  if (cached) return cached;

  const documents: SearchDocument[] = [];

  for (const page of STATIC_PAGES) {
    documents.push({
      id: page.id,
      group: 'pages',
      title: translate(page.title, language),
      subtitle: translate(page.description, language),
      href: page.href,
      external: false,
      keywords: translate(page.keywords, language),
    });
  }

  for (const project of PROJECTS) {
    const description = project.description ?? project.caseStudy.challenge;
    const keywords = [
      ...(project.tags ?? []).map((tag) => translate(tag, language)),
      ...(project.categories ?? []).map((category) =>
        translate(PROJECT_CATEGORY_LABELS[category], language),
      ),
      ...PROJECT_EXTRA_TERMS.map((term) => translate(term, language)),
    ];

    documents.push({
      id: `project-${project.slug}`,
      group: 'projects',
      title: project.title,
      subtitle: translate(description, language),
      href: `/projects/${project.slug}`,
      external: false,
      keywords,
    });
  }

  for (const resource of RESOURCES) {
    const keywords = [
      ...(resource.tags ?? []).map((tag) => translate(tag, language)),
      translate(RESOURCE_TYPE_LABELS[resource.type], language),
      translate(RESOURCE_CATEGORY_LABELS[resource.category], language),
      ...RESOURCE_EXTRA_TERMS.map((term) => translate(term, language)),
    ];

    documents.push({
      id: `resource-${resource.id}`,
      group: 'resources',
      title: resource.name,
      subtitle: translate(resource.description, language),
      href: resource.url,
      external: true,
      keywords,
    });
  }

  indexCache.set(language, documents);
  return documents;
}

interface PreparedDocument {
  document: SearchDocument;
  order: number;
  title: string;
  description: string;
  keywords: readonly string[];
}

interface MatchWeights {
  word: number;
  prefix: number;
  substring: number;
}

const TITLE_WEIGHTS: MatchWeights = { word: 100, prefix: 80, substring: 50 };
const KEYWORD_WEIGHTS: MatchWeights = { word: 28, prefix: 22, substring: 12 };
const DESCRIPTION_WEIGHTS: MatchWeights = { word: 12, prefix: 10, substring: 5 };

const preparedCache = new Map<Language, PreparedDocument[]>();

function getPreparedIndex(language: Language): PreparedDocument[] {
  const cached = preparedCache.get(language);
  if (cached) return cached;

  const prepared = buildSearchIndex(language).map((document, order) => ({
    document,
    order,
    title: normalizeSearchText(document.title),
    description: normalizeSearchText(document.subtitle),
    keywords: document.keywords
      .map((keyword) => normalizeSearchText(keyword))
      .filter(Boolean),
  }));

  preparedCache.set(language, prepared);
  return prepared;
}

function matchScore(
  field: string,
  token: string,
  weights: MatchWeights,
): number {
  if (!field || !field.includes(token)) return 0;

  const words = field.split(' ');
  if (words.includes(token)) return weights.word;
  if (words.some((word) => word.startsWith(token))) return weights.prefix;
  return weights.substring;
}

function scoreDocument(
  prepared: PreparedDocument,
  tokens: readonly string[],
  normalizedQuery: string,
): number {
  let score = 0;

  for (const token of tokens) {
    const titleScore = matchScore(prepared.title, token, TITLE_WEIGHTS);
    let keywordScore = 0;
    for (const keyword of prepared.keywords) {
      keywordScore = Math.max(
        keywordScore,
        matchScore(keyword, token, KEYWORD_WEIGHTS),
      );
    }
    const descriptionScore = matchScore(
      prepared.description,
      token,
      DESCRIPTION_WEIGHTS,
    );

    if (titleScore === 0 && keywordScore === 0 && descriptionScore === 0) {
      return 0;
    }

    score += titleScore + keywordScore + descriptionScore;
  }

  if (prepared.title.startsWith(normalizedQuery)) {
    score += 150;
  }

  return score;
}

function toResult(document: SearchDocument): SearchResult {
  return {
    id: document.id,
    group: document.group,
    title: document.title,
    subtitle: document.subtitle,
    href: document.href,
    external: document.external,
  };
}

export function searchIndex(query: string, language: Language): SearchGroup[] {
  const tokens = tokenizeQuery(query);

  if (tokens.length === 0) {
    const results = getPreparedIndex(language)
      .filter(({ document }) => document.group === 'pages')
      .map(({ document }) => toResult(document));

    return [
      {
        id: 'pages',
        label: translate(EMPTY_QUERY_LABEL, language),
        results,
      },
    ];
  }

  const normalizedQuery = tokens.join(' ');
  const buckets: Record<
    SearchGroupId,
    Array<{ prepared: PreparedDocument; score: number }>
  > = {
    pages: [],
    projects: [],
    resources: [],
  };

  for (const prepared of getPreparedIndex(language)) {
    const score = scoreDocument(prepared, tokens, normalizedQuery);
    if (score > 0) {
      buckets[prepared.document.group].push({ prepared, score });
    }
  }

  const groups: SearchGroup[] = [];
  let remaining = MAX_TOTAL_RESULTS;

  for (const groupId of SEARCH_GROUP_ORDER) {
    if (remaining <= 0) break;

    const entries = buckets[groupId]
      .sort(
        (a, b) =>
          b.score - a.score || a.prepared.order - b.prepared.order,
      )
      .slice(0, Math.min(MAX_RESULTS_PER_GROUP, remaining));

    if (entries.length === 0) continue;

    groups.push({
      id: groupId,
      label: translate(SEARCH_GROUP_LABELS[groupId], language),
      results: entries.map(({ prepared }) => toResult(prepared.document)),
    });
    remaining -= entries.length;
  }

  return groups;
}
