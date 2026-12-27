import { localized, useI18n } from '../i18n';
import { useTheme } from './ThemeContext';
import { LIGHT_THEME_ENABLED, type ThemePreference } from './theme';

const THEME_COPY = {
  group: localized('Theme', 'Tema'),
  options: {
    system: localized('System', 'Sistema'),
    light: localized('Light', 'Claro'),
    dark: localized('Dark', 'Oscuro'),
  } satisfies Record<ThemePreference, { en: string; es: string }>,
};

const OPTIONS: readonly ThemePreference[] = ['system', 'light', 'dark'];

export function ThemeSelector({ className = '' }: { className?: string }) {
  const { t } = useI18n();
  const { preference, setPreference } = useTheme();

  if (!LIGHT_THEME_ENABLED) return null;

  return (
    <div
      role="group"
      aria-label={t(THEME_COPY.group)}
      className={`glass-control pointer-events-auto inline-flex h-11 shrink-0 items-center overflow-hidden rounded-full shadow-[inset_0_0_0_1px_var(--ds-line)] ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = preference === option;

        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => setPreference(option)}
            className={[
              'inline-flex h-full cursor-pointer items-center justify-center px-2.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
              active
                ? 'bg-accent-fill text-white'
                : 'text-fg-subtle hover:bg-fg/10 hover:text-fg',
            ].join(' ')}
          >
            {t(THEME_COPY.options[option])}
          </button>
        );
      })}
    </div>
  );
}
