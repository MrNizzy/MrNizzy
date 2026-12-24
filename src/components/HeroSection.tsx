import { lazy, Suspense } from 'react';
import Counter from './reactbits/Counter';
import Dither from './reactbits/Dither';
import SplitFlapText from './reactbits/SplitFlapText';
import { SpotlightPanel } from './SpotlightPanel';
import { HERO, ROLE_WORDS } from '../data/home';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ArrowDownIcon } from './Icons';

const Lanyard = lazy(() => import('./reactbits/Lanyard'));

function ProfileBadge() {
  return (
    <div className="relative w-fit p-3">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0.5 left-0.5 size-2.5 rounded-[2px] bg-accent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0.5 right-0.5 size-2.5 rounded-[2px] bg-iris"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1.5 left-1.5 size-2.5 rounded-[2px] bg-iris"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-1.5 bottom-1.5 size-2.5 rounded-[2px] bg-accent"
      />
      <SpotlightPanel className="rounded-2xl p-2.5" spotlightSize={220}>
        <picture>
          <source
            type="image/avif"
            srcSet="/mrnizzy-96.avif 96w, /mrnizzy-192.avif 192w, /mrnizzy-320.avif 320w, /mrnizzy-640.avif 640w"
            sizes="(min-width: 40rem) 12rem, 10rem"
          />
          <source
            type="image/webp"
            srcSet="/mrnizzy-96.webp 96w, /mrnizzy-192.webp 192w, /mrnizzy-320.webp 320w, /mrnizzy-640.webp 640w"
            sizes="(min-width: 40rem) 12rem, 10rem"
          />
          <img
            src="/mrnizzy-640.webp"
            alt="MrNizzy"
            width={640}
            height={640}
            loading="lazy"
            decoding="async"
            className="aspect-square w-40 rounded-2xl bg-white object-contain p-1 sm:w-48"
          />
        </picture>
      </SpotlightPanel>
    </div>
  );
}

export function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const showLanyard = isDesktop && !prefersReducedMotion;

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] overflow-hidden lg:min-h-[calc(100svh-4rem)]"
    >
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        <div className="hero-fallback absolute inset-0" />
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_0%,black_58%,transparent_100%)]">
          <Dither
            waveSpeed={0.06}
            waveFrequency={2.6}
            waveAmplitude={0.32}
            waveColor="#f472b6"
            backgroundColor="#0a0a0f"
            colorNum={4}
            pixelSize={4}
            scale={0.95}
            contrast={1.1}
            brightness={-0.02}
            palette={[
              '#0a0a0f',
              '#0f0a17',
              '#181024',
              '#25133d',
              '#3f1d7a',
              '#6d28d9',
              '#9d174d',
              '#f472b6',
            ]}
            ditherMode="bayer4"
            disableAnimation={prefersReducedMotion}
            enableMouseInteraction={!prefersReducedMotion}
            mouseRadius={0.85}
            mouseStrength={0.9}
            mouseEffect="reveal"
            trail={0.55}
            clickRipple
            intro
            className="pointer-events-none opacity-70"
          />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,114,182,0.08),transparent_54%),linear-gradient(180deg,rgba(10,10,15,0.38)_0%,rgba(10,10,15,0.76)_58%,#0a0a0f_100%)]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl content-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-center lg:gap-14 lg:px-8 lg:py-20">
        <div className="grid min-w-0 gap-6 sm:gap-7">
          <div className="flex w-fit max-w-full flex-col gap-2">
            <div className="flex items-center justify-between gap-4 px-1 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-fg-subtle">
              <span>Now boarding</span>
              <span aria-hidden="true" className="flex items-center gap-1">
                <span className="size-1.5 rounded-[2px] bg-accent" />
                <span className="size-1.5 rounded-[2px] bg-iris" />
                <span className="size-1.5 rounded-[2px] bg-fg-subtle" />
              </span>
            </div>
            <SpotlightPanel className="max-w-full rounded-xl px-3 py-2.5 sm:px-4 sm:py-3">
              <SplitFlapText
                words={[...ROLE_WORDS]}
                padTo={20}
                align="left"
                loop={!prefersReducedMotion}
                intro={!prefersReducedMotion}
                flipDuration={0.1}
                stagger={0.035}
                cycleDelay={2400}
                flipsPerChar={6}
                charset="alphanumeric"
                tileColor="#171722"
                textColor="#f4f4f5"
                tileRadius={4}
                gap="clamp(2px, 0.6vw, 4px)"
                fontSize="clamp(8.5px, 2.8vw, 13px)"
                depth={0.55}
                glare={0.22}
                order="left"
                className="max-w-full"
                aria-label="Current roles: Full-stack developer, Angular and NestJS, Kotlin and Compose, offline-first"
              />
            </SpotlightPanel>
          </div>

          <h1
            id="hero-title"
            className="max-w-[15ch] font-display text-[clamp(2.35rem,10.8vw,5.4rem)] font-bold leading-[0.94] tracking-[-0.05em] text-balance text-fg"
          >
            <span className="text-accent">{HERO.lead}</span>{' '}
            <span>{HERO.headline}</span>
          </h1>

          <p className="max-w-[40rem] text-base leading-relaxed text-fg-muted sm:text-lg">
            {HERO.paragraph}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#work"
              className="glass-control inline-flex items-center justify-center gap-2 rounded-full border border-accent/50 px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:bg-accent/10"
            >
              View selected work
              <ArrowDownIcon className="size-4 text-accent" />
            </a>
            <a
              href="#connect"
              className="inline-flex items-center justify-center rounded-full border border-line px-5 py-3 text-sm font-semibold text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              Let&apos;s talk
            </a>
          </div>

          <SpotlightPanel className="mt-1 rounded-2xl" spotlightSize={320}>
            <dl className="grid overflow-hidden sm:grid-cols-3">
              {HERO.metrics.map((metric, index) => (
                <div
                  key={metric.label}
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
                      suffix={metric.suffix}
                      duration={1.15}
                      bounce={0.18}
                      stagger={0.05}
                      fontSize="1em"
                      motionBlur
                      intro
                    />
                  </dt>
                  <dd className="text-sm leading-snug text-fg-muted">
                    {metric.label}
                  </dd>
                </div>
              ))}
            </dl>
          </SpotlightPanel>
        </div>

        <div className="flex w-full flex-col items-center gap-4">
          {showLanyard ? (
            <Suspense fallback={<ProfileBadge />}>
              <div className="relative h-[30rem] w-full max-w-[20rem] lg:h-[34rem]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -left-1 z-10 size-2.5 rounded-[2px] bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-1 -right-1 z-10 size-2.5 rounded-[2px] bg-iris"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 bottom-8 z-10 size-2.5 rounded-[2px] bg-accent"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -left-2.5 z-10 size-1.5 -translate-y-1/2 rounded-[2px] bg-iris"
                />
                <Lanyard
                  frontImage="/mrnizzy-640.webp"
                  orientation="portrait"
                  imageFit="contain"
                  cardColor="#ffffff"
                  finish="glossy"
                  cornerRadius={0.28}
                  size={0.95}
                  anchor="center"
                  strapLength={0.55}
                  strapColor="#111118"
                  strapWidth={0.6}
                  metal="silver"
                  interactive
                  intro
                  breeze={0.35}
                  gravity={1}
                  damping={0.55}
                  elasticity={0.5}
                  className="h-full w-full"
                />
              </div>
            </Suspense>
          ) : (
            <ProfileBadge />
          )}

          <a
            href="https://github.com/MrNizzy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/40 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            MrNizzy on GitHub
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
