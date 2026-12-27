import { Link } from 'react-router-dom';
import GlyphLottery from '../components/GlyphLottery';
import { ArrowUpRightIcon, DownloadIcon } from '../components/Icons';
import { DOWNLOAD_CV_LABEL, getCvPath } from '../data/documents';
import { localized, useI18n, type Localized } from '../i18n';

interface OnlineProfile {
  name: string;
  purpose: Localized<string>;
  url: string;
}

const SKILLS = [
  'Angular',
  'TypeScript',
  'NestJS',
  'SQL',
  'PostgreSQL',
  'Kotlin',
  'Jetpack Compose',
  'Python',
  'HTML/CSS',
  'SASS',
  'Git',
  'Linux',
  'Docker',
] as const;

const ONLINE_PROFILES: readonly OnlineProfile[] = [
  {
    name: 'GitHub',
    purpose: localized(
      'Repositories, most starred first',
      'Repositorios, primero los más destacados',
    ),
    url: 'https://github.com/MrNizzy?tab=repositories&sort=stargazers',
  },
  {
    name: 'GitHub followers',
    purpose: localized('Follow me on GitHub', 'Seguime en GitHub'),
    url: 'https://github.com/MrNizzy?tab=followers',
  },
  {
    name: 'daily.dev',
    purpose: localized('My developer card', 'Mi tarjeta de desarrollador'),
    url: 'https://app.daily.dev/mrnizzy',
  },
];

const ABOUT_COPY = {
  eyebrow: localized('03 / About', '03 / Sobre mí'),
  title: localized('About', 'Sobre mí'),
  tagline: localized(
    'Systems engineer, digital creator, frontend developer and writer.',
    'Ingeniero de sistemas, creador digital, desarrollador frontend y escritor.',
  ),
  artworkAlt: localized('MrNizzy illustration', 'Ilustración de MrNizzy'),
  experienceHeading: localized(
    'Professional experience',
    'Experiencia profesional',
  ),
  experienceBody: localized(
    'Fullstack developer with 3+ years of experience in Angular, NestJS and SQL databases. I led the migration of a system to a decoupled architecture, achieving a 50% improvement in performance and scalability. Passionate about innovation and agile development.',
    'Desarrollador fullstack con más de 3 años de experiencia en Angular, NestJS y bases de datos SQL. Lideré la migración de un sistema a una arquitectura desacoplada, logrando una mejora del 50 % en rendimiento y escalabilidad. Apasionado por la innovación y el desarrollo ágil.',
  ),
  education: localized(
    'Systems Engineering, Universidad del Valle (2017–2024) — degree thesis: migration and redesign of Invessoft to a decoupled architecture.',
    'Ingeniería de Sistemas, Universidad del Valle (2017–2024) — trabajo de grado: migración y rediseño de Invessoft a una arquitectura desacoplada.',
  ),
  historyPrefix: localized(
    'Read the full work history on the ',
    'Lee la trayectoria laboral completa en la ',
  ),
  homePage: localized('home page', 'página de inicio'),
  historyMiddle: localized(
    ', or see what I have built in ',
    ', o mira lo que he construido en ',
  ),
  projects: localized('Projects', 'Proyectos'),
  skillsHeading: localized('Technical skills', 'Habilidades técnicas'),
  skillsListAria: localized('Technical skills', 'Habilidades técnicas'),
  skillsNotePrefix: localized(
    'The complete list of tools is on the ',
    'La lista completa de herramientas está en la ',
  ),
  passionsHeading: localized(
    'Passions & hobbies',
    'Pasiones y pasatiempos',
  ),
  passionsBody: localized(
    'I am passionate about writing, watching anime and playing video games. I also enjoy building side projects, experimenting with game development and sharing what I learn.',
    'Me apasiona escribir, ver anime y jugar videojuegos. También disfruto crear proyectos paralelos, experimentar con el desarrollo de videojuegos y compartir lo que aprendo.',
  ),
  onlineHeading: localized('Find me online', 'Dónde encontrarme'),
  onlineListAria: localized('Online profiles', 'Perfiles en línea'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
  backToHome: localized('Back to home', 'Volver al inicio'),
  contact: localized('Contact', 'Contacto'),
};

const INLINE_LINK_CLASS =
  'font-semibold text-accent underline-offset-4 hover:underline';

const SKILL_CHIP_CLASS =
  'inline-flex items-center rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-fg-subtle';

const SECTION_CLASS =
  'mt-10 grid gap-4 border-t border-line py-8 sm:mt-12 sm:py-10 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10';

export function AboutPage() {
  const { language, t } = useI18n();

  return (
    <section
      aria-labelledby="about-title"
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
            {t(ABOUT_COPY.eyebrow)}
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-end lg:gap-12">
          <div className="grid min-w-0 gap-4">
            <h1
              id="about-title"
              aria-label={t(ABOUT_COPY.title)}
              className="font-display text-fg pb-[0.16em]"
            >
              <GlyphLottery
                text={t(ABOUT_COPY.title)}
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
                fontSize="clamp(3rem, 10.5vw, 7.5rem)"
                fontWeight={700}
                letterSpacing="0.04em"
                lineHeight={1}
                align="left"
                className="max-w-full"
                ariaLabel={t(ABOUT_COPY.title)}
              />
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
              {t(ABOUT_COPY.tagline)}
            </p>
          </div>

          <div className="relative w-40 max-w-[15rem] justify-self-start sm:w-48 lg:w-full lg:justify-self-end">
            <span
              aria-hidden="true"
              className="absolute -top-2 -left-2 size-2.5 rounded-[2px] bg-accent"
            />
            <span
              aria-hidden="true"
              className="absolute -right-2 -bottom-2 size-2 rounded-[2px] bg-iris"
            />
            <div className="rounded-card border border-line bg-surface/50 p-2 shadow-[var(--ds-shadow-float)]">
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-canvas">
                <img
                  src="/mrnizzy-card.webp"
                  alt={t(ABOUT_COPY.artworkAlt)}
                  className="size-full object-cover"
                  loading="eager"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      <section aria-labelledby="experience-title" className={SECTION_CLASS}>
        <h2
          id="experience-title"
          className="flex items-start gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent"
        >
          <span
            aria-hidden="true"
            className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
          />
          {t(ABOUT_COPY.experienceHeading)}
        </h2>

        <div className="grid min-w-0 gap-4">
          <p className="max-w-3xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {t(ABOUT_COPY.experienceBody)}
          </p>
          <p className="max-w-3xl text-sm leading-relaxed text-fg-subtle">
            {t(ABOUT_COPY.education)}
          </p>
          <p className="max-w-3xl text-sm leading-relaxed text-fg-subtle">
            {t(ABOUT_COPY.historyPrefix)}
            <Link to="/" className={INLINE_LINK_CLASS}>
              {t(ABOUT_COPY.homePage)}
            </Link>
            {t(ABOUT_COPY.historyMiddle)}
            <Link to="/projects" className={INLINE_LINK_CLASS}>
              {t(ABOUT_COPY.projects)}
            </Link>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="skills-title" className={SECTION_CLASS}>
        <h2
          id="skills-title"
          className="flex items-start gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent"
        >
          <span
            aria-hidden="true"
            className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
          />
          {t(ABOUT_COPY.skillsHeading)}
        </h2>

        <div className="grid min-w-0 gap-4">
          <ul
            role="list"
            aria-label={t(ABOUT_COPY.skillsListAria)}
            className="flex max-w-3xl flex-wrap gap-2"
          >
            {SKILLS.map((skill) => (
              <li key={skill} className={SKILL_CHIP_CLASS}>
                {skill}
              </li>
            ))}
          </ul>
          <p className="max-w-3xl text-sm leading-relaxed text-fg-subtle">
            {t(ABOUT_COPY.skillsNotePrefix)}
            <Link to="/" className={INLINE_LINK_CLASS}>
              {t(ABOUT_COPY.homePage)}
            </Link>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="passions-title" className={SECTION_CLASS}>
        <h2
          id="passions-title"
          className="flex items-start gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent"
        >
          <span
            aria-hidden="true"
            className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
          />
          {t(ABOUT_COPY.passionsHeading)}
        </h2>

        <p className="max-w-3xl text-base leading-relaxed text-fg-muted sm:text-lg">
          {t(ABOUT_COPY.passionsBody)}
        </p>
      </section>

      <section aria-labelledby="online-title" className={SECTION_CLASS}>
        <h2
          id="online-title"
          className="flex items-start gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-accent"
        >
          <span
            aria-hidden="true"
            className="mt-1.5 size-1.5 shrink-0 rounded-[2px] bg-accent"
          />
          {t(ABOUT_COPY.onlineHeading)}
        </h2>

        <ul
          role="list"
          aria-label={t(ABOUT_COPY.onlineListAria)}
          className="min-w-0 border-t border-line"
        >
          {ONLINE_PROFILES.map((profile, index) => (
            <li key={profile.url} className="border-b border-line">
              <a
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group -mx-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-3 py-4 transition-colors hover:bg-surface/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:py-5"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-[0.68rem] font-semibold tabular-nums text-accent"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="grid min-w-0 gap-0.5">
                  <span className="font-display text-lg font-semibold break-words text-fg transition-colors group-hover:text-accent sm:text-xl">
                    {profile.name}
                  </span>
                  <span className="text-sm text-fg-muted">
                    {t(profile.purpose)}
                  </span>
                </span>

                <ArrowUpRightIcon className="size-4 shrink-0 text-fg-subtle transition-colors group-hover:text-accent" />
                <span className="sr-only">
                  {t(ABOUT_COPY.opensNewTab)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          to="/"
          className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10"
        >
          <span aria-hidden="true">←</span>
          {t(ABOUT_COPY.backToHome)}
        </Link>
        <Link
          to="/contact"
          className="inline-flex min-h-11 items-center justify-center px-2 text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          {t(ABOUT_COPY.contact)}
        </Link>
        <a
          href={getCvPath(language)}
          download
          type="application/pdf"
          className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
        >
          <DownloadIcon className="size-4 shrink-0 text-accent" />
          {t(DOWNLOAD_CV_LABEL)}
        </a>
      </div>
    </section>
  );
}
