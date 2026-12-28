import { Link } from 'react-router-dom';
import { ArrowRightIcon, ArrowUpRightIcon } from '../components/Icons';
import { CV_SELECTED_PROJECTS } from '../data/cv';
import { localized, useI18n } from '../i18n';

const NOW_PROJECT_IDS = [
  'sprintaria',
  'froggy-cam',
  'codigo-de-policia',
] as const;

const NOW_COPY = {
  eyebrow: localized('Now', 'Ahora'),
  title: localized('Now', 'Ahora'),
  tagline: localized(
    'A short snapshot of what I am focused on at the moment.',
    'Una breve instantánea de aquello en lo que estoy enfocado en este momento.',
  ),
  focusHeading: localized('Current focus', 'Foco actual'),
  focusItems: localized(
    [
      'Building offline-first Android apps with Kotlin and Jetpack Compose.',
      'Open-source and portfolio work, including ngx-icons-extra and this site.',
      'Writing notes and sharing learning resources.',
    ],
    [
      'Construyendo apps Android offline-first con Kotlin y Jetpack Compose.',
      'Trabajo open source y de portafolio, incluidos ngx-icons-extra y este sitio.',
      'Escribiendo notas y compartiendo recursos de aprendizaje.',
    ],
  ),
  recentlyHeading: localized('Recently', 'Recientemente'),
  recentlyBody: localized(
    'My most recent role was Software Developer at WittyPlus, which ended in December 2026.',
    'Mi rol más reciente fue Desarrollador de Software en WittyPlus, que finalizó en diciembre de 2026.',
  ),
  projectsHeading: localized(
    'Selected active projects',
    'Proyectos activos seleccionados',
  ),
  linksHeading: localized('Links', 'Enlaces'),
  links: localized(
    [
      { label: 'View projects', url: '/projects', external: false },
      {
        label: 'ngx-icons-extra on npm',
        url: 'https://www.npmjs.com/package/ngx-icons-extra',
        external: true,
      },
      { label: 'Resources & articles', url: '/resources', external: false },
    ],
    [
      { label: 'Ver proyectos', url: '/projects', external: false },
      {
        label: 'ngx-icons-extra en npm',
        url: 'https://www.npmjs.com/package/ngx-icons-extra',
        external: true,
      },
      { label: 'Recursos y artículos', url: '/resources', external: false },
    ],
  ),
};

const SECTION_TITLE_CLASS =
  'flex items-start gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent';

const TAG_CHIP_CLASS =
  'inline-flex rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-fg-subtle';

export function NowPage() {
  const { t } = useI18n();
  const focusItems = t(NOW_COPY.focusItems);
  const links = t(NOW_COPY.links);
  const projects = NOW_PROJECT_IDS.map((id) =>
    CV_SELECTED_PROJECTS.find((project) => project.id === id),
  ).filter((project): project is (typeof CV_SELECTED_PROJECTS)[number] => Boolean(project));

  return (
    <section
      aria-labelledby="now-title"
      className="relative mx-auto w-full max-w-4xl px-4 pt-32 pb-24 sm:px-6 sm:pt-36 lg:px-8"
    >
      <header className="grid gap-5">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex items-center gap-1">
            <span className="size-2 rounded-[2px] bg-accent" />
            <span className="size-2 rounded-[2px] bg-iris" />
            <span className="size-2 rounded-[2px] bg-accent/50" />
          </span>
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
            {t(NOW_COPY.eyebrow)}
          </span>
        </div>

        <div className="grid gap-4">
          <h1
            id="now-title"
            className="font-display text-[clamp(2.75rem,9vw,5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-fg"
          >
            {t(NOW_COPY.title)}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {t(NOW_COPY.tagline)}
          </p>
        </div>
      </header>

      <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2">
        <section
          aria-labelledby="now-focus-title"
          className="glass-panel rounded-card p-5 sm:p-6"
        >
          <h2 id="now-focus-title" className={SECTION_TITLE_CLASS}>
            <span
              aria-hidden="true"
              className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
            />
            {t(NOW_COPY.focusHeading)}
          </h2>
          <ul role="list" className="mt-4 grid gap-3">
            {focusItems.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-muted sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-[2px] bg-iris"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="now-recently-title"
          className="glass-panel rounded-card p-5 sm:p-6"
        >
          <h2 id="now-recently-title" className={SECTION_TITLE_CLASS}>
            <span
              aria-hidden="true"
              className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
            />
            {t(NOW_COPY.recentlyHeading)}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
            {t(NOW_COPY.recentlyBody)}
          </p>
        </section>
      </div>

      <section aria-labelledby="now-projects-title" className="mt-10 sm:mt-12">
        <h2 id="now-projects-title" className={SECTION_TITLE_CLASS}>
          <span
            aria-hidden="true"
            className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
          />
          {t(NOW_COPY.projectsHeading)}
        </h2>

        <ul role="list" className="mt-4 grid gap-4 sm:grid-cols-3">
          {projects.map((project) => (
            <li
              key={project.id}
              className="glass-panel flex h-full min-w-0 flex-col gap-3 rounded-card p-5"
            >
              <h3 className="font-display text-lg font-semibold leading-tight text-fg">
                {project.title}
              </h3>
              <p className="text-sm leading-relaxed text-fg-muted">
                {t(project.description)}
              </p>
              <ul
                role="list"
                aria-label={`${t(localized('Technologies', 'Tecnologías'))}: ${project.title}`}
                className="mt-auto flex flex-wrap gap-1.5"
              >
                {project.stack.slice(0, 4).map((item) => (
                  <li key={item} className={TAG_CHIP_CLASS}>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="now-links-title" className="mt-10 sm:mt-12">
        <h2 id="now-links-title" className={SECTION_TITLE_CLASS}>
          <span
            aria-hidden="true"
            className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
          />
          {t(NOW_COPY.linksHeading)}
        </h2>

        <ul role="list" className="mt-4 flex flex-wrap gap-3">
          {links.map((link) => (
            <li key={link.url}>
              {link.external ? (
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                >
                  {link.label}
                  <ArrowUpRightIcon className="size-4 shrink-0 text-accent" />
                </a>
              ) : (
                <Link
                  to={link.url}
                  className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                >
                  {link.label}
                  <ArrowRightIcon className="size-4 shrink-0 text-accent" />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
