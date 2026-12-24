import { OFF_CLOCK_ITEMS } from '../data/home';
import { SectionHeading } from './SectionHeading';
import { SpotlightPanel } from './SpotlightPanel';

export function OffClockSection() {
  return (
    <section id="off-clock" aria-labelledby="off-clock-title" className="scroll-mt-24">
      <div className="grid gap-8">
        <SectionHeading
          id="off-clock-title"
          index="04 / Highlights"
          title="Off the clock"
        />

        <ul className="grid gap-3 md:grid-cols-2 md:gap-4" role="list">
          {OFF_CLOCK_ITEMS.map((item) => (
            <li
              key={`${item.text}-${item.link?.text ?? ''}`}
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
                  {item.text}
                  {item.link ? (
                    <>
                      {' '}
                      <a
                        href={item.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium whitespace-nowrap text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
                      >
                        {item.link.text}
                        <span className="sr-only"> (opens in a new tab)</span>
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
