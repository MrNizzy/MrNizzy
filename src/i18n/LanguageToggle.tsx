import { useI18n } from './LanguageContext';
import { LANGUAGE_LABELS, LANGUAGES, localized, type Language } from './types';

const TOGGLE_LABELS = {
  group: localized('Language', 'Idioma'),
};

export function LanguageToggle() {
  const { language, setLanguage, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t(TOGGLE_LABELS.group)}
      className="glass-control pointer-events-auto inline-flex shrink-0 items-center gap-0.5 rounded-full border border-white/15 p-0.5"
    >
      {LANGUAGES.map((code: Language) => {
        const active = language === code;

        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            onClick={() => setLanguage(code)}
            className={[
              'inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full px-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              active
                ? 'bg-accent-fill text-white shadow-[inset_0_1px_0_rgb(255_255_255_/_0.22)]'
                : 'text-fg-subtle hover:bg-white/10 hover:text-fg',
            ].join(' ')}
          >
            {LANGUAGE_LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
