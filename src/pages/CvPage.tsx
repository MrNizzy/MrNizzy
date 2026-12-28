import { Link } from 'react-router-dom';
import { ArrowUpRightIcon, DownloadIcon } from '../components/Icons';
import {
  CV_CERTIFICATIONS,
  CV_EDUCATION,
  CV_EXPERIENCE,
  CV_LANGUAGES,
  CV_PROFILE,
  CV_SELECTED_PROJECTS,
  CV_SKILLS,
} from '../data/cv';
import { DOWNLOAD_CV_LABEL, getCvPath } from '../data/documents';
import { localized, useI18n } from '../i18n';

const CV_COPY = {
  eyebrow: localized('CV', 'CV'),
  backToHome: localized('Back to home', 'Volver al inicio'),
  print: localized('Print / Save PDF', 'Imprimir / Guardar PDF'),
  experience: localized('Experience', 'Experiencia'),
  education: localized('Education', 'Educación'),
  certification: localized('Certification', 'Certificación'),
  skills: localized('Skills', 'Habilidades'),
  languages: localized('Languages', 'Idiomas'),
  selectedProjects: localized('Selected projects', 'Proyectos seleccionados'),
  stackLabel: localized('Stack', 'Stack'),
  technologies: localized('Technologies', 'Tecnologías'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
};

const SECTION_HEADING_CLASS =
  'flex items-start gap-2 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-accent';

const SECTION_CLASS = 'mt-10 sm:mt-12';

const CARD_CLASS = 'glass-panel rounded-card p-5 sm:p-6';

const TAG_CHIP_CLASS =
  'inline-flex rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-fg-subtle';

const ACTION_CLASS =
  'glass-control inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent';

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className={SECTION_HEADING_CLASS}>
      <span
        aria-hidden="true"
        className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
      />
      {children}
    </h2>
  );
}

export function CvPage() {
  const { language, t } = useI18n();

  return (
    <article
      aria-labelledby="cv-title"
      className="cv-page relative mx-auto w-full max-w-5xl px-4 pt-32 pb-24 sm:px-6 sm:pt-36 lg:px-8"
    >
      <header className={CARD_CLASS}>
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex items-center gap-1">
            <span className="size-2 rounded-[2px] bg-accent" />
            <span className="size-2 rounded-[2px] bg-iris" />
            <span className="size-2 rounded-[2px] bg-accent/50" />
          </span>
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
            {t(CV_COPY.eyebrow)}
          </span>
        </div>

        <h1
          id="cv-title"
          className="mt-4 font-display text-[clamp(2.25rem,7vw,4rem)] font-bold leading-[1] tracking-[-0.04em] text-fg"
        >
          {CV_PROFILE.name}
        </h1>
        <p className="mt-2 text-base font-semibold text-accent sm:text-lg">
          {t(CV_PROFILE.role)}
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-fg-muted sm:text-base">
          {t(CV_PROFILE.summary)}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
          <a
            href={getCvPath(language)}
            download
            type="application/pdf"
            className={ACTION_CLASS}
          >
            <DownloadIcon className="size-4 shrink-0 text-accent" />
            {t(DOWNLOAD_CV_LABEL)}
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className={`${ACTION_CLASS} cursor-pointer`}
          >
            {t(CV_COPY.print)}
          </button>
          <Link to="/" className={ACTION_CLASS}>
            <span aria-hidden="true">←</span>
            {t(CV_COPY.backToHome)}
          </Link>
        </div>
      </header>

      <section aria-labelledby="cv-experience-title" className={SECTION_CLASS}>
        <SectionTitle id="cv-experience-title">
          {t(CV_COPY.experience)}
        </SectionTitle>

        <ol role="list" className="mt-4 grid gap-4">
          {CV_EXPERIENCE.map((role) => (
            <li key={`${role.company}-${role.start}`} className={CARD_CLASS}>
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold leading-tight text-fg sm:text-xl">
                    {t(role.position)}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-fg-muted">
                    {role.company}
                  </p>
                </div>
                <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
                  {t(role.period)}
                </p>
              </div>

              <ul role="list" className="mt-3 grid gap-2">
                {t(role.highlights).map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-[2px] bg-iris"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-3 text-xs leading-relaxed text-fg-subtle">
                <span className="font-semibold text-fg-muted">
                  {t(CV_COPY.stackLabel)}:
                </span>{' '}
                {role.stack.join(' · ')}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="cv-education-title" className={SECTION_CLASS}>
        <SectionTitle id="cv-education-title">
          {t(CV_COPY.education)}
        </SectionTitle>

        <ul role="list" className="mt-4 grid gap-4">
          {CV_EDUCATION.map((item) => (
            <li key={item.institution} className={CARD_CLASS}>
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold leading-tight text-fg">
                    {t(item.degree)}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-fg-muted">
                    {item.institution}
                  </p>
                </div>
                <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
                  {t(item.period)}
                </p>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                {t(item.thesis)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cv-certification-title" className={SECTION_CLASS}>
        <SectionTitle id="cv-certification-title">
          {t(CV_COPY.certification)}
        </SectionTitle>

        <ul role="list" className="mt-4 grid gap-4">
          {CV_CERTIFICATIONS.map((item) => (
            <li
              key={`${item.issuer}-${item.year}`}
              className={`${CARD_CLASS} flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1`}
            >
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold leading-tight text-fg">
                  {t(item.name)}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-fg-muted">
                  {item.issuer}
                </p>
              </div>
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
                {item.year}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 grid gap-5 sm:mt-12 lg:grid-cols-2">
        <section aria-labelledby="cv-skills-title">
          <SectionTitle id="cv-skills-title">{t(CV_COPY.skills)}</SectionTitle>

          <div className="mt-4 grid gap-4">
            {CV_SKILLS.map((group) => (
              <div key={group.id} className={CARD_CLASS}>
                <h3 className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-fg-muted">
                  {t(group.label)}
                </h3>
                <ul
                  role="list"
                  aria-label={`${t(CV_COPY.skills)}: ${t(group.label)}`}
                  className="mt-3 flex flex-wrap gap-1.5"
                >
                  {t(group.items).map((skill) => (
                    <li key={skill} className={TAG_CHIP_CLASS}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="cv-languages-title">
          <SectionTitle id="cv-languages-title">
            {t(CV_COPY.languages)}
          </SectionTitle>

          <ul role="list" className="mt-4 grid gap-4">
            {CV_LANGUAGES.map((languageItem) => (
              <li
                key={languageItem.name.en}
                className={`${CARD_CLASS} flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1`}
              >
                <h3 className="font-display text-lg font-semibold leading-tight text-fg">
                  {t(languageItem.name)}
                </h3>
                <p className="text-sm font-semibold text-fg-muted">
                  {t(languageItem.level)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="cv-projects-title" className={SECTION_CLASS}>
        <SectionTitle id="cv-projects-title">
          {t(CV_COPY.selectedProjects)}
        </SectionTitle>

        <ul role="list" className="mt-4 grid gap-4 sm:grid-cols-2">
          {CV_SELECTED_PROJECTS.map((project) => (
            <li
              key={project.id}
              className={`${CARD_CLASS} flex min-w-0 flex-col gap-3`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="font-display text-lg font-semibold leading-tight text-fg">
                  {project.title}
                </h3>
                {project.link ? (
                  <a
                    href={project.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    {t(project.link.label)}
                    <ArrowUpRightIcon className="size-3.5 shrink-0" />
                    <span className="sr-only">{t(CV_COPY.opensNewTab)}</span>
                  </a>
                ) : null}
              </div>
              <p className="text-sm leading-relaxed text-fg-muted">
                {t(project.description)}
              </p>
              <ul
                role="list"
                aria-label={`${t(CV_COPY.technologies)}: ${project.title}`}
                className="mt-auto flex flex-wrap gap-1.5"
              >
                {project.stack.map((item) => (
                  <li key={item} className={TAG_CHIP_CLASS}>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
