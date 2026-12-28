import Dither from './reactbits/Dither';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { usePerformanceTier } from '../performance/PerformanceTierContext';
import { useTheme } from '../theme/ThemeContext';

interface AmbientBackgroundProps {
  variant?: 'home' | 'page';
}

const DARK_DITHER = {
  waveColor: '#f472b6',
  backgroundColor: '#0a0a0f',
  palette: [
    '#0a0a0f',
    '#0f0a17',
    '#181024',
    '#25133d',
    '#3f1d7a',
    '#6d28d9',
    '#9d174d',
    '#f472b6',
  ],
};

const LIGHT_DITHER = {
  waveColor: '#be185d',
  backgroundColor: '#f7f7f8',
  palette: [
    '#f7f7f8',
    '#f6f1f5',
    '#f3e9f2',
    '#efe0ee',
    '#e9d7e9',
    '#e2cce2',
    '#dac1dc',
    '#d1b4d5',
  ],
};

export function AmbientBackground({ variant = 'page' }: AmbientBackgroundProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const { resolved } = useTheme();
  const { isLow } = usePerformanceTier();
  const isHome = variant === 'home';
  const dither = resolved === 'light' ? LIGHT_DITHER : DARK_DITHER;

  const ditherOpacity =
    resolved === 'light'
      ? isHome
        ? 'opacity-[0.5] sm:opacity-[0.6]'
        : 'opacity-[0.38] sm:opacity-[0.45]'
      : isHome
        ? 'opacity-70'
        : 'opacity-45';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none print:hidden absolute inset-x-0 top-0 z-0 overflow-hidden ${
        isHome
          ? 'h-[100svh] lg:h-[calc(100svh-4rem)]'
          : 'h-[clamp(320px,60svh,560px)]'
      }`}
    >
      <div className="hero-fallback absolute inset-0" />
      {!isLow && (
        <div
          className={`absolute inset-0 ${
            isHome
              ? '[mask-image:linear-gradient(to_bottom,black_0%,black_58%,transparent_100%)]'
              : '[mask-image:linear-gradient(to_bottom,black_0%,black_46%,transparent_94%)]'
          }`}
        >
          <Dither
            key={resolved}
            waveSpeed={0.06}
            waveFrequency={2.6}
            waveAmplitude={0.32}
            waveColor={dither.waveColor}
            backgroundColor={dither.backgroundColor}
            colorNum={4}
            pixelSize={4}
            scale={0.95}
            contrast={1.1}
            brightness={-0.02}
            palette={dither.palette}
            ditherMode="bayer4"
            disableAnimation={prefersReducedMotion}
            enableMouseInteraction={!prefersReducedMotion && isHome}
            mouseRadius={0.85}
            mouseStrength={0.9}
            mouseEffect="reveal"
            trail={0.55}
            clickRipple={isHome}
            intro
            className={`pointer-events-none ${ditherOpacity}`}
          />
        </div>
      )}
      <div
        className={`absolute inset-0 ${
          isHome ? 'ambient-overlay-home' : 'ambient-overlay-page'
        }`}
      />
    </div>
  );
}
