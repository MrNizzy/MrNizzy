import { useEffect, useState } from 'react';
import Counter from './reactbits/Counter';
import Dither from './reactbits/Dither';
import ProfileCard from './reactbits/ProfileCard';
import GlyphLottery from './GlyphLottery';
import { SpotlightPanel } from './SpotlightPanel';
import { HERO, ROLE_WORDS } from '../data/home';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ArrowDownIcon } from './Icons';

export function HeroSection() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % ROLE_WORDS.length);
    }, 3400);

    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  const activeRole = prefersReducedMotion
    ? ROLE_WORDS[0]
    : ROLE_WORDS[roleIndex];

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
            <SpotlightPanel className="w-fit max-w-full rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3">
              <GlyphLottery
                text={activeRole}
                color="#f4f4f5"
                accentColor="#f472b6"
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
                ariaLabel={`Current role: ${activeRole}`}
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
                avatarUrl="/mrnizzy-640.webp"
                avatarFit="contain"
                miniAvatarUrl="/mrnizzy-96.webp"
                name="Brallan Hernandez"
                title="Systems Engineer · Full-Stack Developer"
                handle="mr.nizzy"
                status="Colombia"
                statusColor="#f472b6"
                contactText="Email me"
                onContactClick={() => {
                  window.location.href = 'mailto:mr.nizzy@proton.me';
                }}
                theme="dark"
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
            MrNizzy on GitHub
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
