import { CAREER_ROLES, EDUCATION } from '../data/home';
import { SectionHeading } from './SectionHeading';
import { SpotlightPanel } from './SpotlightPanel';

interface TextSegment {
  text: string;
  metric: boolean;
}

const METRIC = /[~<>+]?\d+(?:[.,]\d+)?%/g;

function splitMetrics(value: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let last = 0;

  for (const match of value.matchAll(METRIC)) {
    if (match.index > last) {
      segments.push({ text: value.slice(last, match.index), metric: false });
    }
    segments.push({ text: match[0], metric: true });
    last = match.index + match[0].length;
  }

  if (last < value.length) {
    segments.push({ text: value.slice(last), metric: false });
  }

  return segments;
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-24"
    >
      <div className="grid gap-8">
        <SectionHeading id="experience-title" index="01 / Track record" title="Experience" />

        <ol className="relative grid gap-5 border-l border-line pl-5 sm:gap-6 sm:pl-8">
          {CAREER_ROLES.map((role) => (
            <li key={`${role.company}-${role.position}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[1.6rem] size-3 rounded-[2px] border border-canvas bg-accent sm:-left-[2.375rem]"
              />
              <article>
                <SpotlightPanel className="grid items-start gap-4 rounded-card p-5 sm:p-6 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-x-8">
                <div className="grid content-start gap-1.5">
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-fg">
                    {role.company}
                  </h3>
                  <p className="font-semibold text-accent">{role.position}</p>
                  <p className="text-sm leading-relaxed text-fg-subtle">
                    <time dateTime={role.start}>{role.startLabel}</time>
                    {' — '}
                    <time dateTime={role.end}>{role.endLabel}</time>
                    {` · ${role.months} months`}
                  </p>
                </div>

                <div className="grid gap-4">
                  <ul
                    role="list"
                    className="grid gap-2.5 text-[0.95rem] leading-relaxed text-fg-muted"
                  >
                    {role.highlights.map((highlight) => (
                      <li key={highlight} className="relative pl-4">
                        <span
                          aria-hidden="true"
                          className="absolute top-[0.65em] left-0 size-1.5 rounded-[2px] bg-accent/75"
                        />
                        {splitMetrics(highlight).map((segment, index) =>
                          segment.metric ? (
                            <strong
                              key={`${index}-${segment.text}`}
                              className="font-bold whitespace-nowrap text-fg"
                            >
                              {segment.text}
                            </strong>
                          ) : (
                            <span key={`${index}-${segment.text}`}>{segment.text}</span>
                          ),
                        )}
                      </li>
                    ))}
                  </ul>

                  <ul
                    role="list"
                    className="flex flex-wrap gap-1.5 border-t border-line pt-4"
                  >
                    {role.stack.map((item) => (
                      <li
                        key={item}
                        className="glass-control rounded-full border border-line px-2.5 py-1 font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-fg-subtle"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                </SpotlightPanel>
              </article>
            </li>
          ))}
        </ol>

        <aside>
          <SpotlightPanel
            className="flex items-start gap-3 rounded-card px-5 py-4 text-sm leading-relaxed text-fg-muted"
            spotlightColor="#7c3aed"
          >
            <span
              aria-hidden="true"
              className="mt-1.5 size-2 shrink-0 rounded-[2px] bg-iris"
            />
            <p>
              <strong className="font-semibold text-fg">Education.</strong>{' '}
              {EDUCATION}
            </p>
          </SpotlightPanel>
        </aside>
      </div>
    </section>
  );
}
