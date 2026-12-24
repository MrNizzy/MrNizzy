import Dither from './reactbits/Dither';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface AmbientBackgroundProps {
  variant?: 'home' | 'page';
}

export function AmbientBackground({ variant = 'page' }: AmbientBackgroundProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isHome = variant === 'home';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 z-0 overflow-hidden ${
        isHome
          ? 'h-[100svh] lg:h-[calc(100svh-4rem)]'
          : 'h-[clamp(320px,60svh,560px)]'
      }`}
    >
      <div className="hero-fallback absolute inset-0" />
      <div
        className={`absolute inset-0 ${
          isHome
            ? '[mask-image:linear-gradient(to_bottom,black_0%,black_58%,transparent_100%)]'
            : '[mask-image:linear-gradient(to_bottom,black_0%,black_46%,transparent_94%)]'
        }`}
      >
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
          enableMouseInteraction={!prefersReducedMotion && isHome}
          mouseRadius={0.85}
          mouseStrength={0.9}
          mouseEffect="reveal"
          trail={0.55}
          clickRipple={isHome}
          intro
          className={`pointer-events-none ${isHome ? 'opacity-70' : 'opacity-45'}`}
        />
      </div>
      <div
        className={`absolute inset-0 ${
          isHome
            ? 'bg-[radial-gradient(ellipse_at_top_right,rgba(244,114,182,0.08),transparent_54%),linear-gradient(180deg,rgba(10,10,15,0.38)_0%,rgba(10,10,15,0.76)_58%,#0a0a0f_100%)]'
            : 'bg-[radial-gradient(ellipse_at_top_right,rgba(244,114,182,0.06),transparent_54%),linear-gradient(180deg,rgba(10,10,15,0.42)_0%,rgba(10,10,15,0.68)_46%,#0a0a0f_100%)]'
        }`}
      />
    </div>
  );
}
