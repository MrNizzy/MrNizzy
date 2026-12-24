import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { localized, useI18n } from '../i18n';

const PLACEHOLDER_COPY = {
  badge: localized(
    'Concept route — content coming next',
    'Ruta de concepto — contenido próximamente',
  ),
  backToHome: localized('Back to home', 'Volver al inicio'),
};

interface PlaceholderPageProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function PlaceholderPage({ title, description, children }: PlaceholderPageProps) {
  const { t } = useI18n();

  return (
    <section className="relative mx-auto w-full max-w-4xl px-4 pt-32 pb-20 sm:px-6 sm:pt-36 lg:px-8">
      <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 flex items-center gap-1.5 p-5 sm:p-7"
        >
          <span className="size-2 rounded-[2px] bg-accent" />
          <span className="size-2 rounded-[2px] bg-iris" />
          <span className="size-2 rounded-[2px] bg-accent/50" />
        </div>

        <span className="inline-flex max-w-full items-center rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[0.65rem] font-semibold uppercase leading-snug tracking-[0.16em] text-accent sm:text-[0.7rem]">
          {t(PLACEHOLDER_COPY.badge)}
        </span>

        <h1 className="mt-6 max-w-[18ch] font-display text-[clamp(2.25rem,7.5vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-balance text-fg">
          {title}
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
          {description}
        </p>

        {children}

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="glass-control inline-flex items-center justify-center gap-2 rounded-full border border-accent/50 px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent hover:bg-accent/10"
          >
            <span aria-hidden="true">←</span>
            {t(PLACEHOLDER_COPY.backToHome)}
          </Link>
        </div>
      </div>
    </section>
  );
}
