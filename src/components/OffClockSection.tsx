import { OFF_CLOCK_ITEMS } from '../data/home';
import { localized, useI18n } from '../i18n';
import { SectionHeading } from './SectionHeading';
import { SpotlightPanel } from './SpotlightPanel';

const OFF_CLOCK_COPY = {
  index: localized('04 / Highlights', '04 / Destacados'),
  title: localized('Off the clock', 'Fuera del trabajo'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
};

export function OffClockSection() {
  const { t } = useI18n();

  return (
    <section id="off-clock" aria-labelledby="off-clock-title" className="scroll-mt-24">
      <div className="grid gap-8">
        <SectionHeading
          id="off-clock-title"
          index={t(OFF_CLOCK_COPY.index)}
          title={t(OFF_CLOCK_COPY.title)}
        />

        <ul className="grid gap-3 md:grid-cols-2 md:gap-4" role="list">
          {OFF_CLOCK_ITEMS.map((item, index) => (
            <li
              key={`${item.icon}-${index}`}
            >
              <SpotlightPanel
                className="flex items-start gap-3 rounded-2xl p-4"
                spotlightSize={200}
                intensity={0.1}
                borderGlow={0.45}
              >
                <img
                  src={item.icon}
                  alt=""
                  width="36"
                  height="36"
                  loading="lazy"
                  decoding="async"
                  className="size-9 shrink-0 object-contain"
                />
                <p className="text-[0.95rem] leading-relaxed text-fg-muted">
                  {t(item.text)}
                  {item.link ? (
                    <>
                      {' '}
                      <a
                        href={item.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium whitespace-nowrap text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        {t(item.link.text)}
                        <span className="sr-only">{t(OFF_CLOCK_COPY.opensNewTab)}</span>
                      </a>
                    </>
                  ) : null}
                </p>
              </SpotlightPanel>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
