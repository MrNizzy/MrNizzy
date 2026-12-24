import { SCREENSHOT_SIZES, screenshotSources, type Project } from '../data/projects';

interface ProjectDeckCardProps {
  project: Project;
  index: number;
  total: number;
  eager?: boolean;
}

function formatNumber(value: number) {
  return String(value).padStart(2, '0');
}

export function ProjectDeckCard({
  project,
  index,
  total,
  eager = false,
}: ProjectDeckCardProps) {
  const sources = screenshotSources(project);

  return (
    <article className="relative isolate h-full w-full overflow-hidden rounded-[22px] border border-line bg-surface text-fg">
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
          draggable={false}
          className="pointer-events-none absolute inset-0 size-full object-cover object-top select-none"
        />
      </picture>

      <span
        aria-hidden="true"
        className="project-deck-topfade pointer-events-none absolute inset-x-0 top-0 h-24"
      />

      <span
        aria-hidden="true"
        className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-canvas/75 px-2.5 py-1 font-mono text-[0.6rem] font-semibold tracking-[0.14em] text-fg backdrop-blur-sm"
      >
        {formatNumber(index + 1)}
        <span className="text-fg-subtle">/ {formatNumber(total)}</span>
      </span>

      <div className="project-deck-scrim absolute inset-x-0 bottom-0 z-10 grid gap-1.5 px-4 pt-24 pb-4 sm:px-5 sm:pb-5">
        {project.categories?.length ? (
          <p className="truncate font-mono text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-fg-muted">
            {project.categories.join(' · ')}
          </p>
        ) : null}
        <div className="flex min-w-0 items-center gap-2.5">
          {project.icon ? (
            <span
              className={`grid h-7 shrink-0 place-items-center overflow-hidden rounded-chip ${
                project.iconOnLight
                  ? 'w-10 bg-white px-1 py-0.5'
                  : 'w-7 bg-white/10'
              }`}
            >
              <img
                src={project.icon}
                alt=""
                width={28}
                height={28}
                loading={eager ? 'eager' : 'lazy'}
                decoding="async"
                draggable={false}
                className="pointer-events-none h-full w-full object-contain select-none"
              />
            </span>
          ) : null}
          <h3 className="min-w-0 truncate font-display text-lg font-bold tracking-[-0.02em] text-fg sm:text-xl">
            {project.title}
          </h3>
        </div>
      </div>
    </article>
  );
}
