import { useEffect, useState } from 'react';
import Counter from './reactbits/Counter';
import ProfileCard from './reactbits/ProfileCard';
import GlyphLottery from './GlyphLottery';
import { SpotlightPanel } from './SpotlightPanel';
import { getCvPath, DOWNLOAD_CV_LABEL } from '../data/documents';
import { HERO, ROLE_WORDS } from '../data/home';
import { localized, useI18n } from '../i18n';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { THEME_PALETTES } from '../theme/theme';
import { useTheme } from '../theme/ThemeContext';
import { ArrowDownIcon, DownloadIcon } from './Icons';

const HERO_COPY = {
  nowBoarding: localized('Now boarding', 'Ahora abordando'),
  currentRole: localized('Current role', 'Rol actual'),
  viewWork: localized('View selected work', 'Ver proyectos destacados'),
  letsTalk: localized("Let's talk", 'Hablemos'),
  profileTitle: localized(
    'Systems Engineer · Full-Stack Developer',
    'Ingeniero de Sistemas · Full-Stack',
  ),
  profileContact: localized('Email me', 'Escríbeme'),
  github: localized('MrNizzy on GitHub', 'MrNizzy en GitHub'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
};

export function HeroSection() {
  const { language, t } = useI18n();
  const { resolved } = useTheme();
  const palette = THEME_PALETTES[resolved];
  const prefersReducedMotion = usePrefersReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const roleWords = t(ROLE_WORDS);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roleWords.length);
    }, 3400);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion, roleWords.length]);

  const activeRole = prefersReducedMotion
    ? roleWords[0]
    : roleWords[roleIndex] ?? roleWords[0];

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] overflow-hidden lg:min-h-[calc(100svh-4rem)]"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl content-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center lg:gap-14 lg:px-8 lg:py-20">
        <div className="grid min-w-0 gap-6 sm:gap-7">
          <div className="flex w-fit max-w-full flex-col gap-2">
            <div className="flex items-center justify-between gap-4 px-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-fg-subtle">
              <span>{t(HERO_COPY.nowBoarding)}</span>
              <span aria-hidden="true" className="flex items-center gap-1">
                <span className="size-1.5 rounded-[2px] bg-accent" />
                <span className="size-1.5 rounded-[2px] bg-iris" />
                <span className="size-1.5 rounded-[2px] bg-fg-subtle" />
              </span>
            </div>
            <SpotlightPanel className="w-fit max-w-full rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3">
              <GlyphLottery
                text={activeRole}
                spinSpeed={18}
                duration={0.55}
                stagger={0.055}
                brake={0.55}
                bounce={0.45}
                blur={0.6}
                fade={0.7}
                flash={0.6}
                trigger="mount"
                clickToSpin
                fontSize="clamp(0.7rem, 2.9vw, 0.98rem)"
                fontWeight={700}
                letterSpacing="0.08em"
                lineHeight={1.35}
                align="left"
                className="max-w-full"
                ariaLabel={`${t(HERO_COPY.currentRole)}: ${activeRole}`}
              />
            </SpotlightPanel>
          </div>

          <h1
            id="hero-title"
            className={[
              'font-display text-fg text-balance',
              language === 'es'
                ? 'max-w-[19ch] text-[clamp(2rem,7.6vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.045em]'
                : 'max-w-[15ch] text-[clamp(2.35rem,10.8vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.05em]',
            ].join(' ')}
          >
            <span className="text-accent">{t(HERO.lead)}</span>{' '}
            <span>{t(HERO.headline)}</span>
          </h1>

          <p className="max-w-[40rem] text-base leading-relaxed text-fg-muted sm:text-lg">
            {t(HERO.paragraph)}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#work"
              className="glass-control inline-flex items-center justify-center gap-2 rounded-full border border-accent/50 px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:bg-accent/10"
            >
              {t(HERO_COPY.viewWork)}
              <ArrowDownIcon className="size-4 text-accent" />
            </a>
            <a
              href="#connect"
              className="inline-flex items-center justify-center rounded-full border border-line px-5 py-3 text-sm font-semibold text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              {t(HERO_COPY.letsTalk)}
            </a>
            <a
              href={getCvPath(language)}
              download
              type="application/pdf"
              className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
            >
              <DownloadIcon className="size-4 shrink-0 text-accent" />
              {t(DOWNLOAD_CV_LABEL)}
            </a>
          </div>

          <SpotlightPanel className="mt-1 rounded-2xl" spotlightSize={320}>
            <dl className="grid overflow-hidden sm:grid-cols-3">
              {HERO.metrics.map((metric, index) => (
                <div
                  key={metric.label.en}
                  className={[
                    'grid gap-1 px-4 py-4',
                    index > 0
                      ? 'border-t border-line sm:border-l sm:border-t-0'
                      : '',
                  ].join(' ')}
                >
                  <dt className="font-display text-[1.7rem] font-semibold leading-none tracking-[-0.03em] text-fg">
                    <Counter
                      value={metric.value}
                      suffix={t(metric.suffix)}
                      duration={1.15}
                      bounce={0.18}
                      stagger={0.05}
                      fontSize="1em"
                      motionBlur
                      intro
                    />
                  </dt>
                  <dd className="text-sm leading-snug text-fg-muted">
                    {t(metric.label)}
                  </dd>
                </div>
              ))}
            </dl>
          </SpotlightPanel>
        </div>

        <div className="flex w-full flex-col items-center gap-4">
          <div className="flex w-full justify-center lg:justify-end">
            <div className="relative w-full max-w-[21rem]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -left-2 z-10 size-2.5 rounded-[2px] bg-accent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -right-2 z-10 size-2.5 rounded-[2px] bg-iris"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 bottom-8 z-10 size-2.5 rounded-[2px] bg-accent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -left-3 z-10 size-1.5 -translate-y-1/2 rounded-[2px] bg-iris"
              />
              <ProfileCard
                avatarUrl="/mrnizzy-card.webp"
                miniAvatarUrl="/mrnizzy-96.webp"
                name="Brallan Hernandez"
                title={t(HERO_COPY.profileTitle)}
                handle="mr.nizzy"
                status="Colombia"
                statusColor={palette.accent}
                contactText={t(HERO_COPY.profileContact)}
                contactHref="mailto:mr.nizzy@proton.me"
                theme={resolved}
                radius={24}
                holo={0.7}
                glare={0.5}
                parallax={10}
                enableTilt
                tiltStrength={10}
                enableMobileTilt={false}
                intro={!prefersReducedMotion}
              />
            </div>
          </div>

          <a
            href="https://github.com/MrNizzy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/40 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            {t(HERO_COPY.github)}
            <span aria-hidden="true">↗</span>
            <span className="sr-only">{t(HERO_COPY.opensNewTab)}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
