import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  GithubIcon,
} from '../components/Icons';
import { SpotlightPanel } from '../components/SpotlightPanel';
import {
  PROJECTS,
  PROJECT_CATEGORY_LABELS,
  screenshotSources,
  type Project,
} from '../data/projects';
import { localized, useI18n } from '../i18n';
import { NotFoundPage } from './NotFoundPage';

const CASE_STUDY_COPY = {
  eyebrow: localized('Case study', 'Caso de estudio'),
  back: localized('Back to projects', 'Volver a proyectos'),
  contextHeading: localized('Context', 'Contexto'),
  approachHeading: localized('Approach', 'Enfoque'),
  highlightsHeading: localized('Highlights', 'Aspectos destacados'),
  factsHeading: localized('Project facts', 'Datos del proyecto'),
  categoryLabel: localized('Category', 'Categoría'),
  stackLabel: localized('Stack', 'Stack'),
  statusLabel: localized('Status', 'Estado'),
  screenshotOf: localized('Screenshot of', 'Captura de pantalla de'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
  forItem: localized('for', 'para'),
  noLinksNote: localized(
    'No public links are available for this project.',
    'No hay enlaces públicos disponibles para este proyecto.',
  ),
  navLabel: localized('Project navigation', 'Navegación de proyectos'),
  previous: localized('Previous project', 'Proyecto anterior'),
  next: localized('Next project', 'Proyecto siguiente'),
};

const SECTION_CLASS = 'grid gap-3 border-t border-line pt-6';
const SECTION_TITLE_CLASS =
  'flex items-start gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent';
const SECTION_BODY_CLASS =
  'max-w-3xl text-base leading-relaxed text-fg-muted sm:text-lg';
const TAG_CHIP_CLASS =
  'inline-flex rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-fg-subtle';
const FACT_LABEL_CLASS =
  'font-mono text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle';
const STATUS_CHIP_CLASS =
  'inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-fg-subtle';
const PRIMARY_LINK_CLASS =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-transparent bg-accent-fill px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-fill-hover';
const SECONDARY_LINK_CLASS =
  'glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10';
const NAV_LINK_CLASS =
  'glass-control flex min-h-11 min-w-0 items-center justify-between gap-3 rounded-card border border-line px-4 py-3 text-fg transition-colors hover:border-line-strong hover:bg-fg/5';

function isGithubUrl(url: string) {
  try {
    const hostname = new URL(url).hostname;
    return hostname === 'github.com' || hostname === 'www.github.com';
  } catch {
    return false;
  }
}

function CaseStudyScreenshot({ project }: { project: Project }) {
  const { t } = useI18n();
  const [failed, setFailed] = useState(false);
  const sources = screenshotSources(project);
  const alt = `${t(CASE_STUDY_COPY.screenshotOf)} ${project.title}`;

  return (
    <div className="aspect-video overflow-hidden rounded-xl border border-line bg-canvas">
      {failed ? (
        <img
          src={sources.src}
          alt={alt}
          width={1280}
          height={720}
          loading="eager"
          decoding="async"
          className="size-full object-cover object-top"
        />
      ) : (
        <picture>
          {sources.srcset ? (
            <source
              type="image/webp"
              srcSet={sources.srcset}
              sizes="(min-width: 1024px) 64rem, 100vw"
            />
          ) : null}
          <img
            src={sources.src}
            alt={alt}
            width={1280}
            height={720}
            loading="eager"
            decoding="async"
            onError={() => setFailed(true)}
            className="size-full object-cover object-top"
          />
        </picture>
      )}
    </div>
  );
}

function StatusChip({ label }: { label: string }) {
  return (
    <span className={STATUS_CHIP_CLASS}>
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-[2px] bg-accent"
      />
      {label}
    </span>
  );
}

export function ProjectCaseStudyPage() {
  const { t } = useI18n();
  const { search } = useLocation();
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const categories = (project.categories ?? [])
    .map((category) => t(PROJECT_CATEGORY_LABELS[category]))
    .join(' · ');
  const tags = (project.tags ?? []).map((tag) => t(tag));
  const highlights = t(project.caseStudy.highlights);
  const description = project.description ? t(project.description) : '';
  const status = project.status ? t(project.status) : '';
  const currentIndex = PROJECTS.findIndex(
    (item) => item.slug === project.slug,
  );
  const previousProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < PROJECTS.length - 1
      ? PROJECTS[currentIndex + 1]
      : undefined;

  return (
    <section
      aria-labelledby="case-study-title"
      className="relative mx-auto w-full max-w-6xl px-4 pt-28 pb-20 sm:px-6 sm:pt-32 lg:px-8"
    >
      <Link to={`/projects${search}`} className={SECONDARY_LINK_CLASS}>
        <ArrowLeftIcon className="size-4 shrink-0" />
        {t(CASE_STUDY_COPY.back)}
      </Link>

      <header className="mt-6 grid min-w-0 gap-5 sm:mt-8">
        <div className="flex flex-wrap items-center gap-3">
          <span aria-hidden="true" className="flex items-center gap-1">
            <span className="size-2 rounded-[2px] bg-accent" />
            <span className="size-2 rounded-[2px] bg-iris" />
            <span className="size-2 rounded-[2px] bg-accent/50" />
          </span>
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
            {categories ? `${categories} · ` : ''}
            {t(CASE_STUDY_COPY.eyebrow)}
          </span>
        </div>

        <div className="grid min-w-0 gap-4">
          <h1
            id="case-study-title"
            className="font-display text-[clamp(2.25rem,7vw,4.75rem)] font-bold leading-[1.02] tracking-[-0.04em] break-words text-fg"
          >
            {project.title}
          </h1>
          {description ? (
            <p className="max-w-3xl text-base leading-relaxed text-fg-muted sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>

        {status || project.links.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2.5">
            {status ? <StatusChip label={status} /> : null}
            {project.links.map((link, linkIndex) => {
              const isGithub = isGithubUrl(link.url);
              const isPrimary = linkIndex === 0 && !status;
              return (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    isPrimary ? PRIMARY_LINK_CLASS : SECONDARY_LINK_CLASS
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
                    {t(CASE_STUDY_COPY.forItem)} {project.title}
                    {t(CASE_STUDY_COPY.opensNewTab)}
                  </span>
                </a>
              );
            })}
          </div>
        ) : null}
      </header>

      <figure className="mt-8 min-w-0 sm:mt-10">
        <div className="rounded-card border border-line bg-surface/50 p-2 shadow-[var(--ds-shadow-float)]">
          <CaseStudyScreenshot project={project} />
        </div>
        <figcaption className="mt-2 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-fg-subtle">
          {t(CASE_STUDY_COPY.screenshotOf)} {project.title}
        </figcaption>
      </figure>

      <div className="mt-10 grid min-w-0 gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start lg:gap-12">
        <article className="grid min-w-0 gap-8">
          <section aria-labelledby="context-title" className={SECTION_CLASS}>
            <h2 id="context-title" className={SECTION_TITLE_CLASS}>
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
              />
              {t(CASE_STUDY_COPY.contextHeading)}
            </h2>
            <p className={SECTION_BODY_CLASS}>{t(project.caseStudy.challenge)}</p>
          </section>

          <section aria-labelledby="approach-title" className={SECTION_CLASS}>
            <h2 id="approach-title" className={SECTION_TITLE_CLASS}>
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
              />
              {t(CASE_STUDY_COPY.approachHeading)}
            </h2>
            <p className={SECTION_BODY_CLASS}>{t(project.caseStudy.approach)}</p>
          </section>

          <section aria-labelledby="highlights-title" className={SECTION_CLASS}>
            <h2 id="highlights-title" className={SECTION_TITLE_CLASS}>
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
              />
              {t(CASE_STUDY_COPY.highlightsHeading)}
            </h2>
            <ul role="list" className="grid max-w-3xl gap-3">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-surface/40 p-4 text-sm leading-relaxed text-fg-muted sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-2 shrink-0 rounded-[2px] bg-accent"
                  />
                  <span className="min-w-0 break-words">{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside
          aria-labelledby="project-facts-title"
          className="min-w-0 lg:sticky lg:top-28"
        >
          <SpotlightPanel className="rounded-card p-5">
            <h2
              id="project-facts-title"
              className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-fg-subtle"
            >
              {t(CASE_STUDY_COPY.factsHeading)}
            </h2>
            <dl className="mt-4 grid gap-4">
              {categories ? (
                <div>
                  <dt className={FACT_LABEL_CLASS}>
                    {t(CASE_STUDY_COPY.categoryLabel)}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed break-words text-fg">
                    {categories}
                  </dd>
                </div>
              ) : null}

              {tags.length > 0 ? (
                <div>
                  <dt className={FACT_LABEL_CLASS}>
                    {t(CASE_STUDY_COPY.stackLabel)}
                  </dt>
                  <dd className="mt-2">
                    <ul role="list" className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <li key={tag} className={TAG_CHIP_CLASS}>
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}

              {status ? (
                <div>
                  <dt className={FACT_LABEL_CLASS}>
                    {t(CASE_STUDY_COPY.statusLabel)}
                  </dt>
                  <dd className="mt-2">
                    <StatusChip label={status} />
                  </dd>
                </div>
              ) : null}
            </dl>

            {project.links.length === 0 ? (
              <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-fg-subtle">
                {t(CASE_STUDY_COPY.noLinksNote)}
              </p>
            ) : null}
          </SpotlightPanel>
        </aside>
      </div>

      {previousProject || nextProject ? (
        <nav
          aria-label={t(CASE_STUDY_COPY.navLabel)}
          className="mt-12 grid gap-3 border-t border-line pt-8 sm:grid-cols-2"
        >
          {previousProject ? (
            <Link
              to={`/projects/${previousProject.slug}${search}`}
              className={`${NAV_LINK_CLASS} sm:col-start-1`}
            >
              <ArrowLeftIcon className="size-4 shrink-0" />
              <span className="grid min-w-0 gap-1">
                <span className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-fg-subtle">
                  {t(CASE_STUDY_COPY.previous)}
                </span>
                <span className="font-display text-base font-bold leading-snug tracking-[-0.01em] break-words">
                  {previousProject.title}
                </span>
              </span>
            </Link>
          ) : null}

          {nextProject ? (
            <Link
              to={`/projects/${nextProject.slug}${search}`}
              className={`${NAV_LINK_CLASS} sm:col-start-2`}
            >
              <span className="grid min-w-0 gap-1">
                <span className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-fg-subtle">
                  {t(CASE_STUDY_COPY.next)}
                </span>
                <span className="font-display text-base font-bold leading-snug tracking-[-0.01em] break-words">
                  {nextProject.title}
                </span>
              </span>
              <ArrowRightIcon className="size-4 shrink-0" />
            </Link>
          ) : null}
        </nav>
      ) : null}
    </section>
  );
}
