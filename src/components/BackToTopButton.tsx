import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { localized, useI18n } from '../i18n';

const BACK_TO_TOP_COPY = {
  label: localized('Back to top', 'Volver arriba'),
};

const SHOW_THRESHOLD = 420;

export function BackToTopButton() {
  const { t } = useI18n();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      setVisible(window.scrollY > SHOW_THRESHOLD);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });

    return () => window.removeEventListener('scroll', update);
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const label = t(BACK_TO_TOP_COPY.label);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={[
        'fixed right-5 bottom-5 z-30 grid min-h-11 min-w-11 cursor-pointer place-items-center rounded-full border border-line-strong bg-surface/85 text-fg shadow-[0_18px_40px_-22px_rgba(0,0,0,0.9)] backdrop-blur-md transition-[opacity,transform,border-color,color] duration-200 hover:border-accent/60 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent sm:right-7 sm:bottom-7',
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-2 opacity-0',
      ].join(' ')}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-5"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}
