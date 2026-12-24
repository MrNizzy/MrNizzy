import PixelCard from './reactbits/PixelCard';
import { SELECTED_WORK } from '../data/home';
import { ArrowUpRightIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

export function SelectedWorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-24">
      <div className="grid gap-8">
        <SectionHeading
          id="work-title"
          index="02 / Departures"
          title="Selected work"
          description="Projects I'm building, from a published Angular library to an Android app in private development."
        />

        <ul className="grid gap-4 md:grid-cols-2 md:gap-6" role="list">
          {SELECTED_WORK.map((project, index) => {
            const isPrivate = project.links.length === 0;

            return (
              <li key={project.title} className="grid">
                <PixelCard
                  variant="pink"
                  trigger="click"
                  theme="dark"
                  radius={24}
                  colors={
                    index === 0
                      ? ['#fbcfe8', '#f472b6', '#7c3aed']
                      : ['#c4b5fd', '#7c3aed', '#db2777']
                  }
                  glowColor={index === 0 ? '#f472b6' : '#7c3aed'}
                  gap={6}
                  speed={70}
                  pixelSize={2}
                  shape="square"
                  origin="pointer"
                  revealDuration={700}
                  spotlight={0.35}
                  glow={0.55}
                  opacity={0.85}
                  intro={false}
                  clickPulse
                  noFocus={false}
                  className="min-h-[22rem] w-full md:min-h-[24rem]"
                >
                  <div className="flex h-full w-full flex-col gap-5 p-5 sm:p-6">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-fg-subtle">
                        {`0${index + 1}`}
                      </span>
                      {isPrivate ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-accent">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-[2px] bg-accent"
                          />
                          In private development
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.04] px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-[2px] bg-iris"
                          />
                          Open source
                        </span>
                      )}
                    </div>

                    <div className="grid gap-2">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-fg-subtle">
                        {project.stack.join(' · ')}
                      </p>
                    </div>

                    <p className="text-[0.95rem] leading-relaxed text-fg-muted">
                      {project.description}
                    </p>

                    {project.links.length > 0 ? (
                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                        {project.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass-control inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-semibold text-fg transition-colors hover:bg-white/10"
                          >
                            {link.text}
                            <ArrowUpRightIcon className="size-4" />
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-auto flex items-center gap-2 pt-2 font-mono text-[0.65rem] font-medium uppercase tracking-[0.16em] text-fg-subtle">
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-[2px] bg-iris"
                        />
                        Android · private build
                      </div>
                    )}
                  </div>
                </PixelCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
