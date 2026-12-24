import { CAREER_ROLES, EDUCATION } from '../data/home';
import { SectionHeading } from './SectionHeading';
import { SpotlightPanel } from './SpotlightPanel';

interface TextSegment {
  text: string;
  metric: boolean;
}

const METRIC = /[~<>+]?\d+(?:[.,]\d+)?%/g;
const ROLE_MONOGRAMS = ['W', 'I', 'WC', 'LA'] as const;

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
  const roles = CAREER_ROLES;
  const lastIndex = roles.length - 1;

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-24"
    >
      <div className="grid gap-8">
        <SectionHeading id="experience-title" index="01 / Track record" title="Experience" />

        {roles.length > 0 ? (
          <ol className="mx-auto grid w-full max-w-3xl">
            {roles.map((role, index) => {
              const isLeft = index % 2 === 0;
              const segmentColor = index % 2 === 0 ? 'text-accent' : 'text-iris';
              const tailColor = index % 2 === 0 ? 'bg-accent' : 'bg-iris';
              const monogram = ROLE_MONOGRAMS[index % ROLE_MONOGRAMS.length];

              return (
                <li key={`${role.company}-${role.position}`} className="relative">
                  <div className="relative">
                    {index < lastIndex ? (
                      <span
                        aria-hidden="true"
                        className={[
                          'absolute top-16 bottom-0 w-3 -translate-x-1/2 md:top-20',
                          tailColor,
                          isLeft ? 'left-[12%]' : 'left-[88%]',
                        ].join(' ')}
                      />
                    ) : null}

                    <div
                      aria-hidden="true"
                      className={[
                        'absolute top-0 z-10 flex size-16 -translate-x-1/2 items-center justify-center rounded-full border-8 bg-surface/90 font-display text-lg font-bold tracking-[-0.03em] text-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_14px_30px_-14px_rgba(0,0,0,0.95)] backdrop-blur md:size-20 md:text-xl',
                        isLeft ? 'left-[12%] border-accent' : 'left-[88%] border-iris',
                      ].join(' ')}
                    >
                      <span>{monogram}</span>
                      <span
                        className={[
                          'absolute top-1.5 right-1.5 size-2 rounded-[2px]',
                          isLeft ? 'bg-iris' : 'bg-accent',
                        ].join(' ')}
                      />
                    </div>

                    <article
                      className={
                        isLeft
                          ? 'pl-[calc(12%+4.75rem)] md:pl-[calc(12%+5.75rem)]'
                          : 'pr-[calc(12%+4.75rem)] md:pr-[calc(12%+5.75rem)]'
                      }
                    >
                      <SpotlightPanel className="grid items-start gap-4 rounded-card p-4 sm:p-5 md:p-6">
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
                                {splitMetrics(highlight).map((segment, segmentIndex) =>
                                  segment.metric ? (
                                    <strong
                                      key={`${segmentIndex}-${segment.text}`}
                                      className="font-bold whitespace-nowrap text-fg"
                                    >
                                      {segment.text}
                                    </strong>
                                  ) : (
                                    <span key={`${segmentIndex}-${segment.text}`}>{segment.text}</span>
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
                  </div>

                  {index < lastIndex ? (
                    <div aria-hidden="true" className={`h-12 w-full md:h-16 ${segmentColor}`}>
                      <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="h-full w-full overflow-visible"
                      >
                        <path
                          d={
                            isLeft
                              ? 'M 12 0 C 12 55, 88 45, 88 100'
                              : 'M 88 0 C 88 55, 12 45, 12 100'
                          }
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="12"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          vectorEffect="non-scaling-stroke"
                        />
                      </svg>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="glass-panel mx-auto w-full max-w-3xl rounded-card px-5 py-8 text-center text-sm leading-relaxed text-fg-muted">
            Experience details are coming soon.
          </div>
        )}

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
