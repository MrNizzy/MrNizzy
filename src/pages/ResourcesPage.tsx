import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import GlyphLottery from '../components/GlyphLottery';
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  CloseIcon,
  GithubIcon,
} from '../components/Icons';
import { SpotlightPanel } from '../components/SpotlightPanel';
import {
  RESOURCES,
  RESOURCE_CATEGORY_LABELS,
  RESOURCE_TYPE_LABELS,
  SORT_ORDERS,
  SORT_ORDER_LABELS,
  sortResources,
  type Resource,
  type ResourceCategory,
  type ResourceType,
  type SortOrder,
} from '../data/resources';
import { localized, useI18n } from '../i18n';
import { isModalLayerOpen } from '../search/modalLayer';

const ALL = 'All' as const;
const DEFAULT_SORT: SortOrder = 'A–Z';

type TypeFilter = typeof ALL | ResourceType;
type CategoryFilter = typeof ALL | ResourceCategory;
type QueryParamKey = 'q' | 'type' | 'category' | 'sort';
type QueryParamUpdates = Partial<Record<QueryParamKey, string | null>>;

const RESOURCE_TYPE_KEYS: ReadonlySet<string> = new Set(
  Object.keys(RESOURCE_TYPE_LABELS),
);
const RESOURCE_CATEGORY_KEYS: ReadonlySet<string> = new Set(
  Object.keys(RESOURCE_CATEGORY_LABELS),
);
const SORT_ORDER_KEYS: ReadonlySet<string> = new Set(SORT_ORDERS);

function parseTypeFilter(value: string | null): TypeFilter {
  if (value && RESOURCE_TYPE_KEYS.has(value)) {
    return value as ResourceType;
  }
  return ALL;
}

function parseCategoryFilter(value: string | null): CategoryFilter {
  if (value && RESOURCE_CATEGORY_KEYS.has(value)) {
    return value as ResourceCategory;
  }
  return ALL;
}

function parseSortOrder(value: string | null): SortOrder {
  if (value && SORT_ORDER_KEYS.has(value)) {
    return value as SortOrder;
  }
  return DEFAULT_SORT;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  const editable = target.closest('[contenteditable]');
  return editable !== null && editable.getAttribute('contenteditable') !== 'false';
}

const RESOURCES_COPY = {
  eyebrow: localized('04 / Resources', '04 / Recursos'),
  title: localized('Resources', 'Recursos'),
  description: localized(
    'Tools, libraries and learning material worth bookmarking. Search by name or tag, or filter by type and category.',
    'Herramientas, librerías y material de aprendizaje que vale la pena guardar. Busca por nombre o etiqueta, o filtra por tipo y categoría.',
  ),
  formLabel: localized('Filter resources', 'Filtrar recursos'),
  searchLabel: localized('Search', 'Buscar'),
  searchPlaceholder: localized(
    'Name, description or tag',
    'Nombre, descripción o etiqueta',
  ),
  clearSearch: localized('Clear search', 'Limpiar búsqueda'),
  typeLabel: localized('Type', 'Tipo'),
  categoryLabel: localized('Category', 'Categoría'),
  sortLabel: localized('Sort', 'Ordenar'),
  all: localized('All', 'Todos'),
  showing: localized('Showing', 'Mostrando'),
  of: localized('of', 'de'),
  resourceSingular: localized('resource', 'recurso'),
  resourcePlural: localized('resources', 'recursos'),
  clearFilters: localized('Clear filters', 'Limpiar filtros'),
  noMatches: localized(
    'No resources match',
    'No hay recursos que coincidan',
  ),
  emptyText: localized(
    'Nothing fits the current search and filters. Try fewer filters or a different search term.',
    'Nada coincide con la búsqueda y los filtros actuales. Prueba con menos filtros o con otro término de búsqueda.',
  ),
  visitWebsite: localized('Visit website', 'Visitar sitio web'),
  repository: localized('Repository', 'Repositorio'),
  tagsFor: localized('Tags for', 'Etiquetas de'),
  more: localized('more', 'más'),
  forItem: localized('for', 'para'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
};

const TAG_CHIP_CLASS =
  'inline-flex rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-fg-subtle';

const FIELD_LABEL_CLASS =
  'mb-1.5 block font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle';

const CONTROL_CLASS =
  'glass-control min-h-11 w-full rounded-xl border border-line px-3.5 text-sm text-fg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

function ResourceCard({
  resource,
  index,
}: {
  resource: Resource;
  index: number;
}) {
  const { t } = useI18n();
  const tags = (resource.tags ?? []).map((tag) => t(tag));
  const visibleTags = tags.slice(0, 4);
  const hiddenTags = tags.slice(4);
  const indexLabel = String(index + 1).padStart(2, '0');
  const metaLabel = `${t(RESOURCE_TYPE_LABELS[resource.type])} · ${t(RESOURCE_CATEGORY_LABELS[resource.category])}`;
  const description = t(resource.description);

  return (
    <li className="grid min-w-0">
      <SpotlightPanel className="flex h-full min-w-0 flex-col gap-4 rounded-card p-4 sm:p-5">
        <div className="flex min-w-0 items-start gap-3">
          {resource.image ? (
            <img
              src={resource.image}
              alt=""
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              className="size-10 shrink-0 rounded-lg border border-line bg-canvas object-cover"
            />
          ) : null}

          <div className="grid min-w-0 flex-1 gap-2">
            <p
              title={metaLabel}
              className="flex min-h-[1.3rem] min-w-0 items-center gap-1.5 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle"
            >
              <span className="shrink-0 text-accent">{indexLabel}</span>
              <span aria-hidden="true" className="shrink-0">
                ·
              </span>
              <span className="min-w-0 truncate">{metaLabel}</span>
            </p>

            <h2
              title={resource.name}
              className="line-clamp-2 min-h-[3.1rem] break-words font-display text-xl font-bold leading-[1.2] tracking-[-0.02em] text-fg sm:min-h-[3.4rem] sm:text-[1.35rem]"
            >
              {resource.name}
            </h2>
          </div>
        </div>

        <p
          title={description}
          className="line-clamp-3 min-h-[4.3rem] break-words text-sm leading-relaxed text-fg-muted"
        >
          {description}
        </p>

        <ul
          role="list"
          aria-label={`${t(RESOURCES_COPY.tagsFor)} ${resource.name}`}
          className="flex min-h-[1.9rem] flex-wrap content-start gap-1.5 overflow-hidden"
        >
          {visibleTags.map((tag) => (
            <li key={tag} className={TAG_CHIP_CLASS}>
              {tag}
            </li>
          ))}
          {hiddenTags.length > 0 ? (
            <li
              className={TAG_CHIP_CLASS}
              title={hiddenTags.join(', ')}
              aria-label={`${hiddenTags.length} ${t(RESOURCES_COPY.more)}: ${hiddenTags.join(', ')}`}
            >
              +{hiddenTags.length}
            </li>
          ) : null}
        </ul>

        <div className="mt-auto flex min-h-[2.75rem] flex-wrap items-center gap-2">
          {resource.url ? (
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-transparent bg-accent-fill px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-fill-hover"
            >
              {t(RESOURCES_COPY.visitWebsite)}
              <ArrowUpRightIcon className="size-4 shrink-0" />
              <span className="sr-only">
                {' '}
                {t(RESOURCES_COPY.forItem)} {resource.name}
                {t(RESOURCES_COPY.opensNewTab)}
              </span>
            </a>
          ) : null}

          {resource.repository ? (
            <a
              href={resource.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10"
            >
              <GithubIcon className="size-4 shrink-0" />
              {t(RESOURCES_COPY.repository)}
              <span className="sr-only">
                {' '}
                {t(RESOURCES_COPY.forItem)} {resource.name}
                {t(RESOURCES_COPY.opensNewTab)}
              </span>
            </a>
          ) : null}
        </div>
      </SpotlightPanel>
    </li>
  );
}

export function ResourcesPage() {
  const { language, t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('q') ?? '';
  const type = parseTypeFilter(searchParams.get('type'));
  const category = parseCategoryFilter(searchParams.get('category'));
  const sort = parseSortOrder(searchParams.get('sort'));
  const [focusSearchRequest, setFocusSearchRequest] = useState(0);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const updateParams = (updates: QueryParamUpdates) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        for (const [key, value] of Object.entries(updates)) {
          if (value) {
            next.set(key, value);
          } else {
            next.delete(key);
          }
        }
        return next;
      },
      { replace: true },
    );
  };

  const types = useMemo<TypeFilter[]>(() => {
    const set = new Set<ResourceType>();
    for (const resource of RESOURCES) {
      if (resource.type) set.add(resource.type);
    }
    const locale = language === 'es' ? 'es' : 'en';
    return [
      ALL,
      ...Array.from(set).sort((a, b) =>
        t(RESOURCE_TYPE_LABELS[a]).localeCompare(
          t(RESOURCE_TYPE_LABELS[b]),
          locale,
        ),
      ),
    ];
  }, [language, t]);

  const categories = useMemo<CategoryFilter[]>(() => {
    const set = new Set<ResourceCategory>();
    for (const resource of RESOURCES) {
      if (resource.category) set.add(resource.category);
    }
    const locale = language === 'es' ? 'es' : 'en';
    return [
      ALL,
      ...Array.from(set).sort((a, b) =>
        t(RESOURCE_CATEGORY_LABELS[a]).localeCompare(
          t(RESOURCE_CATEGORY_LABELS[b]),
          locale,
        ),
      ),
    ];
  }, [language, t]);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return RESOURCES.filter((resource) => {
      const matchesSearch =
        !query ||
        resource.name.toLowerCase().includes(query) ||
        t(resource.description).toLowerCase().includes(query) ||
        (resource.tags ?? []).some((tag) =>
          t(tag).toLowerCase().includes(query),
        );
      const matchesType = type === ALL || resource.type === type;
      const matchesCategory = category === ALL || resource.category === category;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [search, type, category, t]);

  const sortedItems = useMemo(
    () => sortResources(filteredItems, sort),
    [filteredItems, sort],
  );

  const total = RESOURCES.length;
  const shown = filteredItems.length;
  const noun =
    total === 1 ? t(RESOURCES_COPY.resourceSingular) : t(RESOURCES_COPY.resourcePlural);
  const resultsLabel =
    shown === total
      ? `${t(RESOURCES_COPY.showing)} ${total} ${noun}`
      : `${t(RESOURCES_COPY.showing)} ${shown} ${t(RESOURCES_COPY.of)} ${total} ${noun}`;
  const hasActiveFilters =
    search.trim() !== '' || type !== ALL || category !== ALL;

  useEffect(() => {
    if (focusSearchRequest > 0) {
      searchInputRef.current?.focus();
    }
  }, [focusSearchRequest]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/') return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.defaultPrevented) return;
      if (isEditableTarget(event.target)) return;
      if (isModalLayerOpen()) return;
      event.preventDefault();
      searchInputRef.current?.focus();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const clearSearch = () => {
    updateParams({ q: null });
    searchInputRef.current?.focus();
  };

  const clearFilters = () => {
    updateParams({ q: null, type: null, category: null });
    setFocusSearchRequest((value) => value + 1);
  };

  return (
    <section
      aria-labelledby="resources-title"
      className="relative mx-auto w-full max-w-6xl px-4 pt-32 pb-24 sm:px-6 sm:pt-36 lg:px-8"
    >
      <header className="grid gap-5">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex items-center gap-1">
            <span className="size-2 rounded-[2px] bg-accent" />
            <span className="size-2 rounded-[2px] bg-iris" />
            <span className="size-2 rounded-[2px] bg-accent/50" />
          </span>
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
            {t(RESOURCES_COPY.eyebrow)}
          </span>
        </div>

        <div className="grid gap-4">
          <h1
            id="resources-title"
            aria-label={t(RESOURCES_COPY.title)}
            className="pb-[0.16em] font-display text-fg"
          >
            <GlyphLottery
              text={t(RESOURCES_COPY.title)}
              spinSpeed={16}
              duration={0.6}
              stagger={0.055}
              brake={0.55}
              bounce={0.45}
              blur={0.6}
              fade={0.7}
              flash={0.6}
              trigger="mount"
              clickToSpin
              fontSize="clamp(2.4rem, 8.5vw, 6.5rem)"
              fontWeight={700}
              letterSpacing="0.04em"
              lineHeight={1}
              align="left"
              className="max-w-full"
              ariaLabel={t(RESOURCES_COPY.title)}
            />
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {t(RESOURCES_COPY.description)}
          </p>
        </div>
      </header>

      <div className="mt-10 grid gap-3 sm:mt-12">
        <form
          role="search"
          aria-label={t(RESOURCES_COPY.formLabel)}
          onSubmit={(event) => event.preventDefault()}
          className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_10rem_10rem_8.5rem] lg:items-end"
        >
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <label htmlFor="resources-search" className={FIELD_LABEL_CLASS}>
              {t(RESOURCES_COPY.searchLabel)}
            </label>
            <div className="relative">
              <input
                ref={searchInputRef}
                id="resources-search"
                type="search"
                name="search"
                autoComplete="off"
                placeholder={t(RESOURCES_COPY.searchPlaceholder)}
                value={search}
                onChange={(event) => {
                  const value = event.target.value;
                  updateParams({ q: value === '' ? null : value });
                }}
                className={`${CONTROL_CLASS} search-input pr-11 placeholder:text-fg-subtle`}
              />
              {search ? (
                <button
                  type="button"
                  aria-label={t(RESOURCES_COPY.clearSearch)}
                  onClick={clearSearch}
                  className="absolute top-1/2 right-1.5 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-fg-subtle transition-colors hover:bg-fg/5 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <CloseIcon className="size-4" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="min-w-0">
            <label htmlFor="resources-type" className={FIELD_LABEL_CLASS}>
              {t(RESOURCES_COPY.typeLabel)}
            </label>
            <div className="relative">
              <select
                id="resources-type"
                name="type"
                value={type}
                onChange={(event) => {
                  const value = event.target.value as TypeFilter;
                  updateParams({ type: value === ALL ? null : value });
                }}
                className={`${CONTROL_CLASS} select-dark cursor-pointer appearance-none pr-10`}
              >
                {types.map((option) => (
                  <option key={option} value={option}>
                    {option === ALL
                      ? t(RESOURCES_COPY.all)
                      : t(RESOURCE_TYPE_LABELS[option])}
                  </option>
                ))}
              </select>
              <ChevronDownIcon
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-fg-subtle"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label htmlFor="resources-category" className={FIELD_LABEL_CLASS}>
              {t(RESOURCES_COPY.categoryLabel)}
            </label>
            <div className="relative">
              <select
                id="resources-category"
                name="category"
                value={category}
                onChange={(event) => {
                  const value = event.target.value as CategoryFilter;
                  updateParams({ category: value === ALL ? null : value });
                }}
                className={`${CONTROL_CLASS} select-dark cursor-pointer appearance-none pr-10`}
              >
                {categories.map((option) => (
                  <option key={option} value={option}>
                    {option === ALL
                      ? t(RESOURCES_COPY.all)
                      : t(RESOURCE_CATEGORY_LABELS[option])}
                  </option>
                ))}
              </select>
              <ChevronDownIcon
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-fg-subtle"
              />
            </div>
          </div>

          <div className="min-w-0">
            <label htmlFor="resources-sort" className={FIELD_LABEL_CLASS}>
              {t(RESOURCES_COPY.sortLabel)}
            </label>
            <div className="relative">
              <select
                id="resources-sort"
                name="sort"
                value={sort}
                onChange={(event) => {
                  const value = event.target.value as SortOrder;
                  updateParams({ sort: value === DEFAULT_SORT ? null : value });
                }}
                className={`${CONTROL_CLASS} select-dark cursor-pointer appearance-none pr-10`}
              >
                {SORT_ORDERS.map((option) => (
                  <option key={option} value={option}>
                    {t(SORT_ORDER_LABELS[option])}
                  </option>
                ))}
              </select>
              <ChevronDownIcon
                className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-fg-subtle"
              />
            </div>
          </div>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-sm text-fg-subtle"
          >
            {resultsLabel}
          </p>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
            >
              {t(RESOURCES_COPY.clearFilters)}
              <span aria-hidden="true" className="leading-none">
                ×
              </span>
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-6">
        {sortedItems.length > 0 ? (
          <ul
            role="list"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {sortedItems.map((resource, index) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                index={index}
              />
            ))}
          </ul>
        ) : (
          <SpotlightPanel className="grid justify-items-start gap-4 rounded-card p-6 sm:p-8">
            <div className="grid gap-2">
              <h2 className="font-display text-heading text-fg">
                {t(RESOURCES_COPY.noMatches)}
              </h2>
              <p className="max-w-prose text-pretty text-fg-muted">
                {t(RESOURCES_COPY.emptyText)}
              </p>
            </div>
            <button
              type="button"
              onClick={clearFilters}
              className="glass-control inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
            >
              {t(RESOURCES_COPY.clearFilters)}
            </button>
          </SpotlightPanel>
        )}
      </div>
    </section>
  );
}
