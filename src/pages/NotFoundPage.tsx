import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FluidGlass from '../components/reactbits/FluidGlass';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { localized, useI18n } from '../i18n';
import { usePerformanceTier } from '../performance/PerformanceTierContext';
import { THEME_PALETTES } from '../theme/theme';
import { useTheme } from '../theme/ThemeContext';

const NOT_FOUND_COPY = {
  eyebrow: localized('404 / Not found', '404 / No encontrado'),
  errorTag: localized('ERROR 404', 'ERROR 404'),
  title: localized('Page not found', 'Página no encontrada'),
  description: localized(
    "That route doesn't exist yet. Go back home or explore the projects.",
    'Esa ruta todavía no existe. Vuelve al inicio o explora los proyectos.',
  ),
  backToHome: localized('Back to home', 'Volver al inicio'),
  viewProjects: localized('View projects', 'Ver proyectos'),
};

function detectWebGL2(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2'));
  } catch {
    return false;
  }
}

export function NotFoundPage() {
  const { t } = useI18n();
  const { resolved } = useTheme();
  const { isLow } = usePerformanceTier();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [webgl2Available, setWebgl2Available] = useState(true);
  const showGlass = webgl2Available && !isLow;
  const glassTextColor = THEME_PALETTES[resolved].fg;
  const glassColor =
    resolved === 'light'
      ? THEME_PALETTES.light.accentFill
      : THEME_PALETTES.dark.accent;

  useEffect(() => {
    if (isLow) return;
    setWebgl2Available(detectWebGL2());
  }, [isLow]);

  return (
    <section
      aria-labelledby="not-found-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="not-found-glow pointer-events-none absolute inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        {showGlass ? (
          <FluidGlass
            text="404"
            textColor={glassTextColor}
            fontFamily='"Bricolage Grotesque", sans-serif'
            fontWeight={800}
            shape="lens"
            background="transparent"
            size={320}
            color={glassColor}
            tint={0.32}
            dispersion={0.45}
            reflection={1.2}
            frost={0.08}
            shadow={0.45}
            elevation={0.45}
            interaction="follow"
            smoothness={0.5}
            wobble={0.4}
            spin={0.2}
            idle
            morphOnClick={false}
            position={[0.5, 0.5]}
            intro={!prefersReducedMotion}
            maxDevicePixelRatio={1.5}
            className="h-full w-full"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-[clamp(8rem,24vw,20rem)] font-extrabold leading-none tracking-[-0.04em] text-fg select-none">
              404
            </span>
          </div>
        )}
      </div>
      <div
        aria-hidden="true"
        className="not-found-fade pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[58%]"
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-1 flex-col px-4 pt-24 pb-14 sm:px-6 sm:pt-28 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className="size-2 rounded-[2px] bg-accent" />
              <span className="size-2 rounded-[2px] bg-iris" />
              <span className="size-2 rounded-[2px] bg-accent/50" />
            </span>
            <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
              {t(NOT_FOUND_COPY.eyebrow)}
            </span>
          </div>
          <span
            aria-hidden="true"
            className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-accent"
          >
            {t(NOT_FOUND_COPY.errorTag)}
          </span>
        </header>

        <div className="min-h-14 flex-1" />

        <div className="mx-auto grid w-full max-w-3xl justify-items-center gap-5 border-t border-line pt-6 text-center sm:pt-8">
          <div className="grid max-w-2xl min-w-0 justify-items-center gap-4">
            <h1
              id="not-found-title"
              className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.04em] text-fg"
            >
              {t(NOT_FOUND_COPY.title)}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
              {t(NOT_FOUND_COPY.description)}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-accent-fill px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-fill-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
            >
              <span aria-hidden="true">←</span>
              {t(NOT_FOUND_COPY.backToHome)}
            </Link>
            <Link
              to="/projects"
              className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
            >
              {t(NOT_FOUND_COPY.viewProjects)}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
