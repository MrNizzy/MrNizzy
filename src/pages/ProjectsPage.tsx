import { useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import GlyphLottery from '../components/GlyphLottery';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GithubIcon,
} from '../components/Icons';
import { SpotlightPanel } from '../components/SpotlightPanel';
import {
  PROJECTS,
  PROJECT_CATEGORY_LABELS,
  SCREENSHOT_SIZES,
  screenshotSources,
  type Project,
  type ProjectCategory,
} from '../data/projects';
import { localized, useI18n } from '../i18n';

const GITHUB_HOSTS: ReadonlySet<string> = new Set([
  'github.com',
  'www.github.com',
]);

function isGithubUrl(url: string) {
  try {
    return GITHUB_HOSTS.has(new URL(url).hostname);
  } catch {
    return false;
  }
}

const ALL = 'All' as const;

type CategoryFilter = typeof ALL | ProjectCategory;

const PROJECT_CATEGORY_KEYS: ReadonlySet<string> = new Set(
  Object.keys(PROJECT_CATEGORY_LABELS),
);

function parseCategoryFilter(value: string | null): CategoryFilter {
  if (value && PROJECT_CATEGORY_KEYS.has(value)) {
    return value as ProjectCategory;
  }
  return ALL;
}

const PROJECTS_COPY = {
  eyebrow: localized('02 / Archive', '02 / Archivo'),
  title: localized('Projects', 'Proyectos'),
  tagline: localized(
    "Things I've built for clients, courses and fun.",
    'Cosas que he construido para clientes, cursos y diversión.',
  ),
  filterGroup: localized('Filter by category', 'Filtrar por categoría'),
  all: localized('All', 'Todos'),
  clearFilter: localized('Clear filter', 'Limpiar filtro'),
  clearCategoryFilter: localized(
    'Clear category filter',
    'Quitar filtro de categoría',
  ),
  noProjects: localized(
    'No projects in this category yet.',
    'Aún no hay proyectos en esta categoría.',
  ),
  projectSingular: localized('project', 'proyecto'),
  projectPlural: localized('projects', 'proyectos'),
  showing: localized('Showing', 'Mostrando'),
  of: localized('of', 'de'),
  forItem: localized('for', 'para'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
  screenshotOf: localized('Screenshot of', 'Captura de pantalla de'),
  technologiesUsedIn: localized(
    'Technologies used in',
    'Tecnologías usadas en',
  ),
  more: localized('more', 'más'),
  viewCaseStudy: localized('View case study', 'Ver caso de estudio'),
};

function ProjectScreenshot({
  project,
  eager,
  search,
}: {
  project: Project;
  eager: boolean;
  search: string;
}) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  const sources = screenshotSources(project);
  const hasHover = Boolean(project.hoverImage);
  const objectPosition = hasHover ? 'object-center' : 'object-top';
  const imageClassName = `size-full object-cover ${objectPosition} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]`;
  const alt = `${t(PROJECTS_COPY.screenshotOf)} ${project.title}`;

  return (
    <Link
      to={`/projects/${project.slug}${search}`}
      aria-label={`${t(PROJECTS_COPY.viewCaseStudy)}: ${project.title}`}
      className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
    >
      <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-canvas">
        {failed || !sources.srcset ? (
          <img
            src={sources.src}
            alt={alt}
            width={1280}
            height={720}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className={imageClassName}
          />
        ) : (
          <picture>
            <source
              type="image/webp"
              srcSet={sources.srcset}
              sizes={SCREENSHOT_SIZES}
            />
            <img
              src={sources.src}
              alt={alt}
              width={1280}
              height={720}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              onError={() => setFailed(true)}
              className={imageClassName}
            />
          </picture>
        )}

        {project.hoverImage ? (
          <img
            src={project.hoverImage}
            alt=""
            aria-hidden="true"
            width={1920}
            height={1440}
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 size-full translate-y-2 scale-[0.97] object-cover object-center opacity-0 transition-[opacity,transform] duration-500 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100"
          />
        ) : null}
      </div>
    </Link>
  );
}

const TAG_CHIP_CLASS =
  'inline-flex rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-fg-subtle';

function ProjectCard({
  project,
  eager,
  index,
  search,
}: {
  project: Project;
  eager: boolean;
  index: number;
  search: string;
}) {
  const { t } = useI18n();
  const tags = (project.tags ?? []).map((tag) => t(tag));
  const visibleTags = tags.slice(0, 4);
  const hiddenTags = tags.slice(4);
  const hasLinks = project.links.length > 0;
  const indexLabel = String(index + 1).padStart(2, '0');
  const categories = (project.categories ?? [])
    .map((category) => t(PROJECT_CATEGORY_LABELS[category]))
    .join(' · ');
  const description = project.description ? t(project.description) : '';

  return (
    <li className="grid min-w-0">
      <SpotlightPanel className="flex h-full min-w-0 flex-col gap-4 rounded-card p-4 sm:p-5">
        <p className="flex min-h-[1.3rem] min-w-0 items-center gap-1.5 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle">
          <span className="shrink-0 text-accent">{indexLabel}</span>
          <span aria-hidden="true" className="shrink-0">
            ·
          </span>
          <span className="min-w-0 break-words">{categories}</span>
        </p>

        <h2
          title={project.title}
          className="line-clamp-2 min-h-[3.4rem] font-display text-xl font-bold leading-[1.2] tracking-[-0.02em] break-words text-fg sm:min-h-[3.5rem] sm:text-[1.35rem]"
        >
          <Link
            to={`/projects/${project.slug}${search}`}
            className="rounded-sm transition-colors hover:text-accent"
          >
            {project.title}
          </Link>
        </h2>

        <p
          title={description}
          className="line-clamp-4 min-h-[5.7rem] text-sm leading-relaxed break-words text-fg-muted"
        >
          {description}
        </p>

        <ProjectScreenshot project={project} eager={eager} search={search} />

        <ul
          role="list"
          aria-label={`${t(PROJECTS_COPY.technologiesUsedIn)} ${project.title}`}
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
              aria-label={`${hiddenTags.length} ${t(PROJECTS_COPY.more)}: ${hiddenTags.join(', ')}`}
            >
              +{hiddenTags.length}
            </li>
          ) : null}
        </ul>

        <div className="mt-auto flex min-h-[2.75rem] flex-wrap items-center gap-2">
          {project.links.map((link, linkIndex) => {
            const isGithub = isGithubUrl(link.url);
            const isPrimary = linkIndex === 0;

            return (
              <a
                key={`${link.url}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  isPrimary
                    ? 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-transparent bg-accent-fill px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-fill-hover'
                    : 'glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10'
                }
              >
                {isGithub ? (
                  <GithubIcon className="size-4 shrink-0" />
                ) : null}
                {t(link.text)}
                {!isGithub ? (
                  <ArrowUpRightIcon className="size-4 shrink-0" />
                ) : null}
                <span className="sr-only">
                  {' '}
                  {t(PROJECTS_COPY.forItem)} {project.title}
                  {t(PROJECTS_COPY.opensNewTab)}
                </span>
              </a>
            );
          })}

          <Link
            to={`/projects/${project.slug}${search}`}
            className={
              hasLinks
                ? 'glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10'
                : 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-transparent bg-accent-fill px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-fill-hover'
            }
          >
            {t(PROJECTS_COPY.viewCaseStudy)}
            <ArrowRightIcon className="size-4 shrink-0" />
            <span className="sr-only">
              {' '}
              {t(PROJECTS_COPY.forItem)} {project.title}
            </span>
          </Link>

          {!hasLinks && project.status ? (
            <span className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-[2px] bg-accent"
              />
              {t(project.status)}
            </span>
          ) : null}
        </div>
      </SpotlightPanel>
    </li>
  );
}

export function ProjectsPage() {
  const { language, t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const { search } = useLocation();
  const selectedCategory = parseCategoryFilter(searchParams.get('category'));

  const setSelectedCategory = (category: CategoryFilter) => {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (category === ALL) {
          next.delete('category');
        } else {
          next.set('category', category);
        }
        return next;
      },
      { replace: true },
    );
  };

  const categoryKeys = useMemo(() => {
    const set = new Set<ProjectCategory>();
    for (const project of PROJECTS) {
      for (const category of project.categories ?? []) {
        set.add(category);
      }
    }
    const locale = language === 'es' ? 'es' : 'en';
    return Array.from(set).sort((a, b) =>
      t(PROJECT_CATEGORY_LABELS[a]).localeCompare(
        t(PROJECT_CATEGORY_LABELS[b]),
        locale,
      ),
    );
  }, [language, t]);

  const categories = useMemo<CategoryFilter[]>(
    () => [ALL, ...categoryKeys],
    [categoryKeys],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { [ALL]: PROJECTS.length };
    for (const category of categoryKeys) {
      counts[category] = PROJECTS.filter((project) =>
        (project.categories ?? []).includes(category),
      ).length;
    }
    return counts;
  }, [categoryKeys]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === ALL) return PROJECTS;
    return PROJECTS.filter((project) =>
      (project.categories ?? []).includes(selectedCategory),
    );
  }, [selectedCategory]);

  const count = filteredProjects.length;
  const projectNoun =
    count === 1 ? t(PROJECTS_COPY.projectSingular) : t(PROJECTS_COPY.projectPlural);
  const resultsLabel =
    selectedCategory === ALL
      ? `${t(PROJECTS_COPY.showing)} ${count} ${projectNoun}`
      : language === 'es'
        ? `${t(PROJECTS_COPY.showing)} ${count} ${projectNoun} ${t(PROJECTS_COPY.of)} ${t(PROJECT_CATEGORY_LABELS[selectedCategory])}`
        : `${t(PROJECTS_COPY.showing)} ${count} ${t(PROJECT_CATEGORY_LABELS[selectedCategory])} ${projectNoun}`;

  return (
    <section
      aria-labelledby="projects-title"
      className="relative mx-auto w-full max-w-6xl px-4 pt-32 pb-20 sm:px-6 sm:pt-36 lg:px-8"
    >
      <header className="grid gap-5">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex items-center gap-1">
            <span className="size-2 rounded-[2px] bg-accent" />
            <span className="size-2 rounded-[2px] bg-iris" />
            <span className="size-2 rounded-[2px] bg-accent/50" />
          </span>
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
            {t(PROJECTS_COPY.eyebrow)}
          </span>
        </div>
        <div className="grid gap-4">
          <h1
            id="projects-title"
            className="font-display text-fg pb-[0.16em]"
            aria-label={t(PROJECTS_COPY.title)}
          >
            <GlyphLottery
              text={t(PROJECTS_COPY.title)}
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
              fontSize="clamp(3rem, 9vw, 7rem)"
              fontWeight={700}
              letterSpacing="0.04em"
              lineHeight={1}
              align="left"
              className="max-w-full"
              ariaLabel={t(PROJECTS_COPY.title)}
            />
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {t(PROJECTS_COPY.tagline)}
          </p>
        </div>
      </header>

      <div className="mt-10 grid gap-3 sm:mt-12">
        <div
          role="group"
          aria-label={t(PROJECTS_COPY.filterGroup)}
          className="flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            const categoryCount = categoryCounts[category] ?? 0;
            const categoryLabel =
              category === ALL
                ? t(PROJECTS_COPY.all)
                : t(PROJECT_CATEGORY_LABELS[category]);
            const categoryNoun =
              categoryCount === 1
                ? t(PROJECTS_COPY.projectSingular)
                : t(PROJECTS_COPY.projectPlural);

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                aria-label={`${categoryLabel}, ${categoryCount} ${categoryNoun}`}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent ${
                  active
                    ? 'border-transparent bg-accent-fill text-white hover:bg-accent-fill-hover'
                    : 'glass-control border-line text-fg-muted hover:border-line-strong hover:bg-fg/5 hover:text-fg'
                }`}
              >
                {categoryLabel}
                <span
                  aria-hidden="true"
                  className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[0.65rem] font-semibold leading-none tabular-nums ${
                    active
                      ? 'bg-fg/20 text-white'
                      : 'bg-fg/[0.06] text-fg-subtle'
                  }`}
                >
                  {categoryCount}
                </span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-sm text-fg-subtle"
          >
            {resultsLabel}
          </p>
          {selectedCategory !== ALL ? (
            <button
              type="button"
              onClick={() => setSelectedCategory(ALL)}
              aria-label={t(PROJECTS_COPY.clearCategoryFilter)}
              className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
            >
              {t(PROJECTS_COPY.clearFilter)}
              <span aria-hidden="true" className="leading-none">
                ×
              </span>
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-6">
        {count > 0 ? (
          <ul
            className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-3"
            role="list"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                eager={index < 3}
                index={index}
                search={search}
              />
            ))}
          </ul>
        ) : (
          <div className="glass-panel rounded-card p-6 sm:p-8">
            <p className="text-fg-muted">{t(PROJECTS_COPY.noProjects)}</p>
          </div>
        )}
      </div>
    </section>
  );
}
