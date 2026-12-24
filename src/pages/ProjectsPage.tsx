import { useMemo, useState } from 'react';
import { ArrowUpRightIcon, GithubIcon } from '../components/Icons';
import { SpotlightPanel } from '../components/SpotlightPanel';
import {
  PROJECTS,
  SCREENSHOT_SIZES,
  screenshotSources,
  type Project,
} from '../data/projects';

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

function ProjectScreenshot({
  project,
  eager,
}: {
  project: Project;
  eager: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const sources = screenshotSources(project);
  const hasHover = Boolean(project.hoverImage);
  const objectPosition = hasHover ? 'object-center' : 'object-top';
  const imageClassName = `size-full object-cover ${objectPosition} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]`;

  return (
    <div className="group relative aspect-video overflow-hidden rounded-xl border border-line bg-canvas">
      {failed || !sources.srcset ? (
        <img
          src={sources.src}
          alt={`Screenshot of ${project.title}`}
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
            alt={`Screenshot of ${project.title}`}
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
  );
}

const TAG_CHIP_CLASS =
  'inline-flex rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-fg-subtle';

function ProjectCard({
  project,
  eager,
  index,
}: {
  project: Project;
  eager: boolean;
  index: number;
}) {
  const tags = project.tags ?? [];
  const visibleTags = tags.slice(0, 4);
  const hiddenTags = tags.slice(4);
  const hasLinks = project.links.length > 0;
  const indexLabel = String(index + 1).padStart(2, '0');
  const categories = (project.categories ?? []).join(' · ');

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
          {project.title}
        </h2>

        <p
          title={project.description}
          className="line-clamp-4 min-h-[5.7rem] text-sm leading-relaxed break-words text-fg-muted"
        >
          {project.description ?? ''}
        </p>

        <ProjectScreenshot project={project} eager={eager} />

        <ul
          role="list"
          aria-label={`Technologies used in ${project.title}`}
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
          {hasLinks
            ? project.links.map((link, linkIndex) => {
                const isGithub = isGithubUrl(link.url);
                const isPrimary = linkIndex === 0;

                return (
                  <a
                    key={`${link.text}-${link.url}`}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      isPrimary
                        ? 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-transparent bg-accent-fill px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-fill-hover'
                        : 'glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-white/10'
                    }
                  >
                    {isGithub ? (
                      <GithubIcon className="size-4 shrink-0" />
                    ) : null}
                    {link.text}
                    {!isGithub ? (
                      <ArrowUpRightIcon className="size-4 shrink-0" />
                    ) : null}
                    <span className="sr-only">
                      {' '}
                      for {project.title} (opens in a new tab)
                    </span>
                  </a>
                );
              })
            : project.status
              ? (
                  <span className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
                    <span
                      aria-hidden="true"
                      className="size-1.5 shrink-0 rounded-[2px] bg-accent"
                    />
                    {project.status}
                  </span>
                )
              : null}
        </div>
      </SpotlightPanel>
    </li>
  );
}

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const project of PROJECTS) {
      for (const category of project.categories ?? []) {
        set.add(category);
      }
    }
    return ['All', ...Array.from(set).sort()];
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const category of categories) {
      if (category === 'All') continue;
      counts[category] = PROJECTS.filter((project) =>
        (project.categories ?? []).includes(category)
      ).length;
    }
    return counts;
  }, [categories]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) =>
      (project.categories ?? []).includes(selectedCategory)
    );
  }, [selectedCategory]);

  const count = filteredProjects.length;
  const privateCount = useMemo(
    () => PROJECTS.filter((project) => Boolean(project.status)).length,
    []
  );

  return (
    <section
      aria-labelledby="projects-title"
      className="relative mx-auto w-full max-w-6xl px-4 pt-32 pb-20 sm:px-6 sm:pt-36 lg:px-8"
    >
      <header className="relative border-y border-line">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-px w-24 bg-accent sm:w-36"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-24 h-px w-10 bg-iris sm:left-36"
        />

        <div className="grid gap-8 py-9 sm:py-11 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-14 lg:py-12">
          <div className="grid content-start gap-6">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="flex items-center gap-1">
                <span className="size-2 rounded-[2px] bg-accent" />
                <span className="size-2 rounded-[2px] bg-iris" />
              </span>
              <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
                02 / Archive
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
            </div>

            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h1
                id="projects-title"
                className="font-display text-[clamp(3.2rem,11vw,8rem)] font-extrabold leading-[0.82] tracking-[-0.06em] text-fg"
              >
                Projects
              </h1>
              <span
                aria-hidden="true"
                className="mb-1 inline-block size-3 rounded-[2px] bg-accent sm:mb-2 sm:size-3.5"
              />
            </div>

            <p className="max-w-lg text-base leading-relaxed text-fg-muted sm:text-lg">
              Things I've built for clients, courses and fun.
            </p>
          </div>

          <dl
            aria-label="Archive summary"
            className="grid grid-cols-3 gap-4 self-end border-t border-line pt-5 lg:grid-cols-1 lg:gap-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7"
          >
            <div className="flex flex-col-reverse gap-1 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:border-b lg:border-line lg:py-3">
              <dt className="flex items-center gap-1.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-fg-subtle">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-[2px] bg-accent"
                />
                Projects
              </dt>
              <dd className="font-mono text-xl font-semibold leading-none text-fg lg:text-sm">
                {String(PROJECTS.length).padStart(2, '0')}
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-1 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:border-b lg:border-line lg:py-3">
              <dt className="flex items-center gap-1.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-fg-subtle">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-[2px] bg-iris"
                />
                Private builds
              </dt>
              <dd className="font-mono text-xl font-semibold leading-none text-fg lg:text-sm">
                {String(privateCount).padStart(2, '0')}
              </dd>
            </div>
            <div className="flex flex-col-reverse gap-1 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:py-3">
              <dt className="flex items-center gap-1.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-fg-subtle">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-[2px] bg-accent/60"
                />
                Categories
              </dt>
              <dd className="font-mono text-xl font-semibold leading-none text-fg lg:text-sm">
                {String(categories.length - 1).padStart(2, '0')}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="mt-10 grid gap-3 sm:mt-12">
        <div
          role="group"
          aria-label="Filter by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            const categoryCount = categoryCounts[category] ?? 0;

            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                aria-label={`${category}, ${categoryCount} ${categoryCount === 1 ? 'project' : 'projects'}`}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent ${
                  active
                    ? 'border-transparent bg-accent-fill text-white hover:bg-accent-fill-hover'
                    : 'glass-control border-line text-fg-muted hover:border-line-strong hover:bg-white/5 hover:text-fg'
                }`}
              >
                {category}
                <span
                  aria-hidden="true"
                  className={`inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[0.65rem] font-semibold leading-none tabular-nums ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-white/[0.06] text-fg-subtle'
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
            {selectedCategory === 'All'
              ? `Showing ${count} ${count === 1 ? 'project' : 'projects'}`
              : `Showing ${count} ${selectedCategory} ${count === 1 ? 'project' : 'projects'}`}
          </p>
          {selectedCategory !== 'All' ? (
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              aria-label="Clear category filter"
              className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
            >
              Clear filter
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
              />
            ))}
          </ul>
        ) : (
          <div className="glass-panel rounded-card p-6 sm:p-8">
            <p className="text-fg-muted">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
