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
      className="pointer-events-auto inline-flex h-11 shrink-0 items-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md"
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
              'inline-flex h-full min-w-[2.55rem] cursor-pointer items-center justify-center px-2.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent',
              active
                ? 'bg-accent-fill text-white'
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
