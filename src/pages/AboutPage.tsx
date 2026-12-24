import { Link } from 'react-router-dom';
import GlyphLottery from '../components/GlyphLottery';
import { ArrowUpRightIcon } from '../components/Icons';

interface OnlineProfile {
  name: string;
  purpose: string;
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
    purpose: 'Repositories, most starred first',
    url: 'https://github.com/MrNizzy?tab=repositories&sort=stargazers',
  },
  {
    name: 'GitHub followers',
    purpose: 'Follow me on GitHub',
    url: 'https://github.com/MrNizzy?tab=followers',
  },
  {
    name: 'daily.dev',
    purpose: 'My developer card',
    url: 'https://app.daily.dev/mrnizzy',
  },
];

const INLINE_LINK_CLASS =
  'font-semibold text-accent underline-offset-4 hover:underline';

const SKILL_CHIP_CLASS =
  'inline-flex items-center rounded-full border border-line px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-fg-subtle';

const SECTION_CLASS =
  'mt-10 grid gap-4 border-t border-line py-8 sm:mt-12 sm:py-10 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-10';

export function AboutPage() {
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
            03 / About
          </span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-end lg:gap-12">
          <div className="grid min-w-0 gap-4">
            <h1
              id="about-title"
              aria-label="About"
              className="font-display text-fg pb-[0.16em]"
            >
              <GlyphLottery
                text="About"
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
                fontSize="clamp(3.4rem, 11vw, 8rem)"
                fontWeight={700}
                letterSpacing="0.04em"
                lineHeight={1}
                align="left"
                className="max-w-full"
                ariaLabel="About"
              />
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
              Systems engineer, digital creator, frontend developer and writer.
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
            <div className="rounded-card border border-line bg-surface/50 p-2 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)]">
              <div className="aspect-[4/5] overflow-hidden rounded-xl bg-canvas">
                <img
                  src="/mrnizzy-card.webp"
                  alt="MrNizzy illustration"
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
          Professional experience
        </h2>

        <div className="grid min-w-0 gap-4">
          <p className="max-w-3xl text-base leading-relaxed text-fg-muted sm:text-lg">
            Fullstack developer with 3+ years of experience in Angular, NestJS
            and SQL databases. I led the migration of a system to a decoupled
            architecture, achieving a 50% improvement in performance and
            scalability. Passionate about innovation and agile development.
          </p>
          <p className="max-w-3xl text-sm leading-relaxed text-fg-subtle">
            Systems Engineering, Universidad del Valle (2017–2024) — degree
            thesis: migration and redesign of Invessoft to a decoupled
            architecture.
          </p>
          <p className="max-w-3xl text-sm leading-relaxed text-fg-subtle">
            Read the full work history on the{' '}
            <Link to="/" className={INLINE_LINK_CLASS}>
              home page
            </Link>
            , or see what I have built in{' '}
            <Link to="/projects" className={INLINE_LINK_CLASS}>
              Projects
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
          Technical skills
        </h2>

        <div className="grid min-w-0 gap-4">
          <ul
            role="list"
            aria-label="Technical skills"
            className="flex max-w-3xl flex-wrap gap-2"
          >
            {SKILLS.map((skill) => (
              <li key={skill} className={SKILL_CHIP_CLASS}>
                {skill}
              </li>
            ))}
          </ul>
          <p className="max-w-3xl text-sm leading-relaxed text-fg-subtle">
            The complete list of tools is on the{' '}
            <Link to="/" className={INLINE_LINK_CLASS}>
              home page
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
          Passions &amp; hobbies
        </h2>

        <p className="max-w-3xl text-base leading-relaxed text-fg-muted sm:text-lg">
          I am passionate about writing, watching anime and playing video
          games. I also enjoy building side projects, experimenting with game
          development and sharing what I learn.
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
          Find me online
        </h2>

        <ul
          role="list"
          aria-label="Online profiles"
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
                    {profile.purpose}
                  </span>
                </span>

                <ArrowUpRightIcon className="size-4 shrink-0 text-fg-subtle transition-colors group-hover:text-accent" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          to="/"
          className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-white/10"
        >
          <span aria-hidden="true">←</span>
          Back to home
        </Link>
        <Link
          to="/contact"
          className="inline-flex min-h-11 items-center justify-center px-2 text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          Contact
        </Link>
      </div>
    </section>
  );
}
