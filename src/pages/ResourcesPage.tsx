import { useEffect, useMemo, useRef, useState } from 'react';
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
  SORT_ORDERS,
  sortResources,
  type Resource,
  type SortOrder,
} from '../data/resources';

const ALL = 'All';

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
  const tags = resource.tags ?? [];
  const visibleTags = tags.slice(0, 4);
  const hiddenTags = tags.slice(4);
  const indexLabel = String(index + 1).padStart(2, '0');
  const metaLabel = `${resource.type} · ${resource.category}`;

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
          title={resource.description}
          className="line-clamp-3 min-h-[4.3rem] break-words text-sm leading-relaxed text-fg-muted"
        >
          {resource.description}
        </p>

        <ul
          role="list"
          aria-label={`Tags for ${resource.name}`}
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
              aria-label={`${hiddenTags.length} more: ${hiddenTags.join(', ')}`}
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
              Visit website
              <ArrowUpRightIcon className="size-4 shrink-0" />
              <span className="sr-only">
                {' '}
                for {resource.name} (opens in a new tab)
              </span>
            </a>
          ) : null}

          {resource.repository ? (
            <a
              href={resource.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-white/10"
            >
              <GithubIcon className="size-4 shrink-0" />
              Repository
              <span className="sr-only">
                {' '}
                for {resource.name} (opens in a new tab)
              </span>
            </a>
          ) : null}
        </div>
      </SpotlightPanel>
    </li>
  );
}

export function ResourcesPage() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState(ALL);
  const [category, setCategory] = useState(ALL);
  const [sort, setSort] = useState<SortOrder>('A–Z');
  const [focusSearchRequest, setFocusSearchRequest] = useState(0);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const types = useMemo(() => {
    const set = new Set<string>();
    for (const resource of RESOURCES) {
      if (resource.type) set.add(resource.type);
    }
    return [ALL, ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const resource of RESOURCES) {
      if (resource.category) set.add(resource.category);
    }
    return [ALL, ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, []);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return RESOURCES.filter((resource) => {
      const matchesSearch =
        !query ||
        resource.name.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query) ||
        resource.tags?.some((tag) => tag.toLowerCase().includes(query));
      const matchesType = type === ALL || resource.type === type;
      const matchesCategory = category === ALL || resource.category === category;
      return matchesSearch && matchesType && matchesCategory;
    });
  }, [search, type, category]);

  const sortedItems = useMemo(
    () => sortResources(filteredItems, sort),
    [filteredItems, sort]
  );

  const total = RESOURCES.length;
  const shown = filteredItems.length;
  const noun = total === 1 ? 'resource' : 'resources';
  const resultsLabel =
    shown === total
      ? `Showing ${total} ${noun}`
      : `Showing ${shown} of ${total} ${noun}`;
  const hasActiveFilters =
    search.trim() !== '' || type !== ALL || category !== ALL;

  useEffect(() => {
    if (focusSearchRequest > 0) {
      searchInputRef.current?.focus();
    }
  }, [focusSearchRequest]);

  const clearSearch = () => {
    setSearch('');
    searchInputRef.current?.focus();
  };

  const clearFilters = () => {
    setSearch('');
    setType(ALL);
    setCategory(ALL);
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
            04 / Resources
          </span>
        </div>

        <div className="grid gap-4">
          <h1
            id="resources-title"
            aria-label="Resources"
            className="pb-[0.16em] font-display text-fg"
          >
            <GlyphLottery
              text="Resources"
              color="#f4f4f5"
              accentColor="#f472b6"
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
              ariaLabel="Resources"
            />
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
            Tools, libraries and learning material worth bookmarking. Search by
            name or tag, or filter by type and category.
          </p>
        </div>
      </header>

      <div className="mt-10 grid gap-3 sm:mt-12">
        <form
          role="search"
          aria-label="Filter resources"
          onSubmit={(event) => event.preventDefault()}
          className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_10rem_10rem_8.5rem] lg:items-end"
        >
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            <label htmlFor="resources-search" className={FIELD_LABEL_CLASS}>
              Search
            </label>
            <div className="relative">
              <input
                ref={searchInputRef}
                id="resources-search"
                type="search"
                name="search"
                autoComplete="off"
                placeholder="Name, description or tag"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className={`${CONTROL_CLASS} search-input pr-11 placeholder:text-fg-subtle`}
              />
              {search ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={clearSearch}
                  className="absolute top-1/2 right-1.5 inline-flex size-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-fg-subtle transition-colors hover:bg-white/5 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <CloseIcon className="size-4" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="min-w-0">
            <label htmlFor="resources-type" className={FIELD_LABEL_CLASS}>
              Type
            </label>
            <div className="relative">
              <select
                id="resources-type"
                name="type"
                value={type}
                onChange={(event) => setType(event.target.value)}
                className={`${CONTROL_CLASS} select-dark cursor-pointer appearance-none pr-10`}
              >
                {types.map((option) => (
                  <option key={option} value={option}>
                    {option}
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
              Category
            </label>
            <div className="relative">
              <select
                id="resources-category"
                name="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                className={`${CONTROL_CLASS} select-dark cursor-pointer appearance-none pr-10`}
              >
                {categories.map((option) => (
                  <option key={option} value={option}>
                    {option}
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
              Sort
            </label>
            <div className="relative">
              <select
                id="resources-sort"
                name="sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOrder)}
                className={`${CONTROL_CLASS} select-dark cursor-pointer appearance-none pr-10`}
              >
                {SORT_ORDERS.map((option) => (
                  <option key={option} value={option}>
                    {option}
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
              Clear filters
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
                No resources match
              </h2>
              <p className="max-w-prose text-pretty text-fg-muted">
                Nothing fits the current search and filters. Try fewer filters
                or a different search term.
              </p>
            </div>
            <button
              type="button"
              onClick={clearFilters}
              className="glass-control inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
            >
              Clear filters
            </button>
          </SpotlightPanel>
        )}
      </div>
    </section>
  );
}
