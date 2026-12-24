import { useMemo, useState } from 'react';
import { ArrowDownIcon } from '../components/Icons';
import Aurora from '../components/reactbits/Aurora';
import InfiniteMenu, {
  type InfiniteMenuItem,
} from '../components/reactbits/InfiniteMenu';
import {
  PROJECTS,
  screenshotSources,
  type Project,
} from '../data/projects';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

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

function formatNumber(value: number) {
  return String(value).padStart(2, '0');
}

function getMenuImage(project: Project) {
  const { src, srcset } = screenshotSources(project);
  const smallestRendition = srcset.split(',')[0]?.trim().split(/\s+/)[0];
  return smallestRendition || src;
}

export function ProjectsPage() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const project of PROJECTS) {
      for (const category of project.categories ?? []) {
        set.add(category);
      }
    }
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) =>
      (project.categories ?? []).includes(selectedCategory)
    );
  }, [selectedCategory]);

  const menuItems = useMemo<InfiniteMenuItem[]>(
    () =>
      filteredProjects.map((project) => {
        const links = project.links.map((link) => ({
          text: link.text,
          url: link.url,
          github: isGithubUrl(link.url),
        }));

        return {
          image: getMenuImage(project),
          title: project.title,
          description: project.description,
          link: links[0]?.url,
          categories: project.categories,
          tags: project.tags,
          links,
        };
      }),
    [filteredProjects]
  );

  const count = filteredProjects.length;
  const safeActiveIndex =
    count > 0 ? Math.min(Math.max(activeIndex, 0), count - 1) : 0;
  const activeProject = count > 0 ? filteredProjects[safeActiveIndex] : undefined;

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setActiveIndex(0);
  };

  const handleSelectProject = (index: number) => {
    if (index < 0 || index >= count) return;
    setActiveIndex(index);
  };

  const handlePrev = () => {
    if (count < 2) return;
    setActiveIndex(
      (current) => (Math.min(Math.max(current, 0), count - 1) - 1 + count) % count
    );
  };

  const handleNext = () => {
    if (count < 2) return;
    setActiveIndex(
      (current) => (Math.min(Math.max(current, 0), count - 1) + 1) % count
    );
  };

  return (
    <section
      aria-labelledby="projects-title"
      className="relative w-full overflow-x-clip pb-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-28 pb-5 sm:px-6 sm:pt-32 lg:px-8">
        <header className="grid gap-3.5">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className="size-2 rounded-[2px] bg-accent" />
              <span className="size-2 rounded-[2px] bg-iris" />
              <span className="size-2 rounded-[2px] bg-accent/50" />
            </span>
            <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
              02 / Archive
            </span>
          </div>
          <div className="grid gap-2">
            <h1
              id="projects-title"
              className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-balance text-fg"
            >
              Projects
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-fg-muted">
              Things I've built for clients, courses and fun.
            </p>
          </div>
        </header>

        <div className="mt-4 grid gap-3">
          <div
            role="group"
            aria-label="Filter by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'border-transparent bg-accent-fill text-white hover:bg-accent-fill-hover'
                      : 'glass-control border-line text-fg-muted hover:border-line-strong hover:bg-white/5 hover:text-fg'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="text-sm text-fg-subtle"
            >
              Showing {count} {count === 1 ? 'project' : 'projects'}
            </p>
          </div>
        </div>
      </div>

      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {activeProject
          ? `${activeProject.title}, project ${safeActiveIndex + 1} of ${count}`
          : 'No projects in this category yet.'}
      </p>

      {count > 0 && activeProject ? (
        <>
          <div className="relative w-full overflow-hidden">
            <div className="project-globe-stage relative h-[min(76svh,600px)] min-h-[560px] max-h-[780px] w-full sm:h-[min(76svh,740px)]">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#0a0a0f]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <Aurora
                  colorStops={['#7c3aed', '#f472b6', '#4c1d95']}
                  amplitude={1}
                  blend={0.55}
                  speed={0.55}
                  height={0.55}
                  scale={1}
                  glow={0.55}
                  brightness={0.9}
                  layers={2}
                  mouseInteraction={false}
                  opacity={0.65}
                  paused={prefersReducedMotion}
                  intro={!prefersReducedMotion}
                  dpr={1.5}
                  className="h-full w-full"
                />
              </div>
              <div aria-hidden="true" className="project-globe-scrim pointer-events-none absolute inset-0" />
              <InfiniteMenu
                items={menuItems}
                count={28}
                tileSize={0.58}
                roundness={0.12}
                zoom={1.7}
                pullBack={1}
                stretch={0.55}
                inertia={0.65}
                autoplay={prefersReducedMotion ? 0 : 5}
                grayscale={0.12}
                dim={0.35}
                intro={!prefersReducedMotion}
                showInfo={true}
                theme="dark"
                accentColor="#f472b6"
                backgroundColor="transparent"
                activeIndex={safeActiveIndex}
                onActiveChange={(_item, index) => setActiveIndex(index)}
                className="h-full w-full"
              />

              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={handlePrev}
                    disabled={count < 2}
                    className="glass-control pointer-events-auto grid size-10 cursor-pointer place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-fg-subtle hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowDownIcon className="size-4 rotate-90" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={handleNext}
                    disabled={count < 2}
                    className="glass-control pointer-events-auto grid size-10 cursor-pointer place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-fg-subtle hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowDownIcon className="size-4 -rotate-90" />
                  </button>
                  <p className="ml-1 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-fg-subtle [text-shadow:0_1px_12px_rgba(0,0,0,0.85)]">
                    <span className="text-fg">
                      {formatNumber(safeActiveIndex + 1)}
                    </span>
                    {' / '}
                    {formatNumber(count)}
                  </p>
                </div>
                <p className="flex items-center gap-1.5 whitespace-nowrap text-right font-mono text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-fg-subtle [text-shadow:0_1px_12px_rgba(0,0,0,0.85)]">
                  Drag <span aria-hidden="true">·</span>{' '}
                  <span aria-hidden="true">← →</span>
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-6xl px-4 pt-5 sm:px-6 lg:px-8">
            <nav aria-label="Project index" className="min-w-0 border-t border-line pt-5">
              <ul role="list" className="flex flex-wrap gap-1.5">
                {filteredProjects.map((project, index) => {
                  const active = index === safeActiveIndex;

                  return (
                    <li key={project.title} className="min-w-0 max-w-full">
                      <button
                        type="button"
                        onClick={() => handleSelectProject(index)}
                        aria-label={`${formatNumber(index + 1)} ${project.title}`}
                        aria-current={active ? 'true' : undefined}
                        className={`inline-flex min-h-10 max-w-full min-w-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-2 text-left transition-colors ${
                          active
                            ? 'border-accent/60 bg-accent/15 text-accent'
                            : 'glass-control border-line text-fg-subtle hover:border-line-strong hover:bg-white/5 hover:text-fg'
                        }`}
                      >
                        <span className="shrink-0 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em]">
                          {formatNumber(index + 1)}
                        </span>
                        <span className="min-w-0 break-words font-sans text-[0.7rem] font-semibold leading-tight tracking-normal">
                          {project.title}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </>
      ) : (
        <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
          <p className="rounded-card border border-line bg-surface/60 px-6 py-12 text-center text-sm text-fg-muted">
            No projects in this category yet.
          </p>
        </div>
      )}
    </section>
  );
}
