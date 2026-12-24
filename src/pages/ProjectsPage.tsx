import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  GithubIcon,
} from '../components/Icons';
import { ProjectDeckCard } from '../components/ProjectDeckCard';
import { SpotlightPanel } from '../components/SpotlightPanel';
import CardSwap, { type CardSwapHandle } from '../components/reactbits/CardSwap';
import { PROJECTS, type Project } from '../data/projects';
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

interface DeckMetrics {
  width: number;
  height: number;
  cardDistance: number;
  verticalDistance: number;
  depth: number;
  skewAmount: number;
  visibleCards: number;
  hoverSpread: number;
  parallax: number;
}

function getDeckMetrics(viewportWidth: number): DeckMetrics {
  if (viewportWidth < 640) {
    const width = Math.max(220, Math.min(280, viewportWidth - 96));

    return {
      width,
      height: Math.round(width * 0.68),
      cardDistance: 14,
      verticalDistance: 20,
      depth: 64,
      skewAmount: 3,
      visibleCards: 3,
      hoverSpread: 0,
      parallax: 0,
    };
  }

  if (viewportWidth < 1024) {
    return {
      width: 380,
      height: 270,
      cardDistance: 28,
      verticalDistance: 34,
      depth: 80,
      skewAmount: 4,
      visibleCards: 3,
      hoverSpread: 0.08,
      parallax: 0.35,
    };
  }

  return {
    width: 520,
    height: 360,
    cardDistance: 36,
    verticalDistance: 42,
    depth: 90,
    skewAmount: 4,
    visibleCards: 4,
    hoverSpread: 0.1,
    parallax: 0.45,
  };
}

function useDeckMetrics(): DeckMetrics {
  const [metrics, setMetrics] = useState<DeckMetrics>(() =>
    getDeckMetrics(typeof window === 'undefined' ? 1024 : window.innerWidth)
  );

  useEffect(() => {
    const update = () => setMetrics(getDeckMetrics(window.innerWidth));
    const compactQuery = window.matchMedia('(max-width: 639px)');
    const wideQuery = window.matchMedia('(min-width: 1024px)');

    update();
    compactQuery.addEventListener('change', update);
    wideQuery.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });
    window.addEventListener('orientationchange', update);

    return () => {
      compactQuery.removeEventListener('change', update);
      wideQuery.removeEventListener('change', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  return metrics;
}

function ProjectDetail({
  project,
  index,
  count,
}: {
  project: Project;
  index: number;
  count: number;
}) {
  return (
    <SpotlightPanel className="grid min-w-0 gap-5 rounded-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle">
          <span className="text-accent">{formatNumber(index + 1)}</span>
          {' / '}
          {formatNumber(count)}
        </p>
        <span className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-fg-subtle">
          <span aria-hidden="true" className="size-1.5 rounded-[2px] bg-accent" />
          Now viewing
        </span>
      </div>

      <div className="grid min-w-0 gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {project.icon ? (
            <span
              className={`grid shrink-0 place-items-center overflow-hidden rounded-chip ${
                project.iconOnLight
                  ? 'h-10 w-16 bg-white p-1'
                  : 'size-10 bg-white/5'
              }`}
            >
              <img
                src={project.icon}
                alt=""
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain"
              />
            </span>
          ) : null}
          <h2 className="min-w-0 font-display text-2xl font-bold tracking-[-0.03em] text-balance text-fg sm:text-3xl">
            {project.title}
          </h2>
        </div>
        {project.description ? (
          <p className="text-pretty leading-relaxed text-fg-muted">
            {project.description}
          </p>
        ) : null}
      </div>

      {project.categories?.length || project.tags?.length ? (
        <div className="grid gap-2.5">
          {project.categories?.length ? (
            <ul role="list" aria-label="Categories" className="flex flex-wrap gap-1.5">
              {project.categories.map((category) => (
                <li
                  key={category}
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-accent"
                >
                  <span aria-hidden="true" className="size-1 rounded-[1px] bg-accent" />
                  {category}
                </li>
              ))}
            </ul>
          ) : null}

          {project.tags?.length ? (
            <ul role="list" aria-label="Tech stack" className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-fg-subtle"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2 pt-1">
        {project.links.map((link, linkIndex) => {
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
              {isGithub ? <GithubIcon className="size-4 shrink-0" /> : null}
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
        })}
      </div>
    </SpotlightPanel>
  );
}

export function ProjectsPage() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const deckMetrics = useDeckMetrics();
  const deckRef = useRef<CardSwapHandle>(null);
  const jumpTargetRef = useRef<number | null>(null);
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

  const count = filteredProjects.length;
  const safeActiveIndex =
    count > 0 ? Math.min(Math.max(activeIndex, 0), count - 1) : 0;
  const activeProject = count > 0 ? filteredProjects[safeActiveIndex] : undefined;

  const handleCategoryChange = (category: string) => {
    jumpTargetRef.current = null;
    setSelectedCategory(category);
    setActiveIndex(0);
  };

  const handleDeckChange = (index: number) => {
    if (index < 0 || index >= filteredProjects.length) return;
    const jumpTarget = jumpTargetRef.current;

    if (jumpTarget !== null) {
      if (index !== jumpTarget) return;
      jumpTargetRef.current = null;
    }

    setActiveIndex(index);
  };

  const handleCardClick = (index: number) => {
    if (index < 0 || index >= filteredProjects.length) return;
    if (index === safeActiveIndex) return;

    jumpTargetRef.current = index;
    setActiveIndex(index);
  };

  const handleSelectProject = (index: number) => {
    if (index < 0 || index >= filteredProjects.length) return;
    if (index === safeActiveIndex) return;

    jumpTargetRef.current = index;
    setActiveIndex(index);
    deckRef.current?.goTo(index);
  };

  const handlePrev = () => {
    if (count < 2) return;
    jumpTargetRef.current = null;
    deckRef.current?.prev();
  };

  const handleNext = () => {
    if (count < 2) return;
    jumpTargetRef.current = null;
    deckRef.current?.next();
  };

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
            02 / Archive
          </span>
        </div>
        <div className="grid gap-4">
          <h1
            id="projects-title"
            className="max-w-[18ch] font-display text-[clamp(2.25rem,7.5vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-balance text-fg"
          >
            Projects
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
            Things I've built for clients, courses and fun.
          </p>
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
          <p
            aria-hidden="true"
            className="hidden font-mono text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle sm:block"
          >
            Drag, click or use ← →
          </p>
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

      <div className="mt-8 sm:mt-10">
        {count > 0 && activeProject ? (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-10">
            <div className="grid min-w-0 content-start gap-5">
              <div className="relative w-full min-w-0 overflow-visible">
                <CardSwap
                  key={selectedCategory}
                  ref={deckRef}
                  width={deckMetrics.width}
                  height={deckMetrics.height}
                  cardDistance={deckMetrics.cardDistance}
                  verticalDistance={deckMetrics.verticalDistance}
                  depth={deckMetrics.depth}
                  skewAmount={deckMetrics.skewAmount}
                  visibleCards={deckMetrics.visibleCards}
                  hoverSpread={deckMetrics.hoverSpread}
                  parallax={deckMetrics.parallax}
                  delay={5000}
                  autoplay={!prefersReducedMotion}
                  pauseOnHover
                  draggable
                  speed={1}
                  bounce={0.35}
                  cardRadius={22}
                  theme="dark"
                  intro={!prefersReducedMotion}
                  ariaLabel="Project deck"
                  onChange={handleDeckChange}
                  onCardClick={handleCardClick}
                >
                  {filteredProjects.map((project, index) => (
                    <ProjectDeckCard
                      key={project.title}
                      project={project}
                      index={index}
                      total={count}
                      eager={index < 2}
                    />
                  ))}
                </CardSwap>
              </div>

              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-fg-subtle">
                  <span className="text-fg">
                    {formatNumber(safeActiveIndex + 1)}
                  </span>
                  {' / '}
                  {formatNumber(count)}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={handlePrev}
                    disabled={count < 2}
                    className="glass-control grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-fg-subtle hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowDownIcon className="size-4 rotate-90" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={handleNext}
                    disabled={count < 2}
                    className="glass-control grid size-11 cursor-pointer place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-fg-subtle hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowDownIcon className="size-4 -rotate-90" />
                  </button>
                </div>
              </div>

              <nav aria-label="Project index" className="min-w-0">
                <ul role="list" className="flex flex-wrap gap-1.5">
                  {filteredProjects.map((project, index) => {
                    const active = index === safeActiveIndex;

                    return (
                      <li key={project.title} className="min-w-0">
                        <button
                          type="button"
                          onClick={() => handleSelectProject(index)}
                          aria-label={`${formatNumber(index + 1)} ${project.title}`}
                          aria-current={active ? 'true' : undefined}
                          className={`inline-flex min-h-10 min-w-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3 py-2 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] transition-colors ${
                            active
                              ? 'border-accent/60 bg-accent/15 text-accent'
                              : 'glass-control border-line text-fg-subtle hover:border-line-strong hover:bg-white/5 hover:text-fg'
                          }`}
                        >
                          <span>{formatNumber(index + 1)}</span>
                          <span className="hidden max-w-[8rem] truncate font-sans text-[0.7rem] font-semibold normal-case tracking-normal sm:inline">
                            {project.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="min-w-0">
              <ProjectDetail
                project={activeProject}
                index={safeActiveIndex}
                count={count}
              />
            </div>
          </div>
        ) : (
          <SpotlightPanel className="rounded-card p-6 sm:p-8">
            <p className="text-fg-muted">No projects in this category yet.</p>
          </SpotlightPanel>
        )}
      </div>
    </section>
  );
}
