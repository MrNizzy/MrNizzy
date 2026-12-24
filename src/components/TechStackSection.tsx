import type { CSSProperties } from 'react';
import { TOOL_GROUPS } from '../data/home';
import { SectionHeading } from './SectionHeading';
import { SpotlightPanel } from './SpotlightPanel';

function iconMaskStyle(icon: string): CSSProperties {
  const value = `url("${icon}")`;
  return {
    maskImage: value,
    WebkitMaskImage: value,
  };
}

export function TechStackSection() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="scroll-mt-24">
      <div className="grid gap-8">
        <SectionHeading
          id="stack-title"
          index="03 / Cargo"
          title="Tech Stack"
          description="The core stack I ship with, plus the rest of the toolbox."
        />

        {TOOL_GROUPS.map((group, groupIndex) => (
          <div key={group.label} className="grid gap-4">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold tracking-[-0.02em] text-fg sm:text-xl">
              <span
                aria-hidden="true"
                className={[
                  'size-2 rounded-[2px]',
                  groupIndex === 0 ? 'bg-accent' : 'bg-iris',
                ].join(' ')}
              />
              {group.label}
            </h3>

            {groupIndex === 0 ? (
              <ul
                role="list"
                className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-3 sm:grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] sm:gap-4"
              >
                {group.tools.map((tool) => (
                  <li key={tool.name} className="flex">
                    <SpotlightPanel
                      className="h-full w-full rounded-2xl"
                      spotlightSize={220}
                      intensity={0.12}
                      borderGlow={0.5}
                    >
                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-full min-h-[8.75rem] w-full flex-col items-center justify-center gap-3 rounded-2xl p-3 text-center transition-colors hover:text-fg"
                      >
                        {tool.monochrome ? (
                          <span
                            aria-hidden="true"
                            className="block size-12 shrink-0 bg-fg [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
                            style={iconMaskStyle(tool.icon)}
                          />
                        ) : (
                          <img
                            src={tool.icon}
                            alt=""
                            width="48"
                            height="48"
                            loading="lazy"
                            decoding="async"
                            className="size-12 shrink-0 object-contain"
                          />
                        )}
                        <span className="text-sm font-medium text-balance text-fg-muted">
                          {tool.name}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </span>
                      </a>
                    </SpotlightPanel>
                  </li>
                ))}
              </ul>
            ) : (
              <ul role="list" className="flex flex-wrap gap-2">
                {group.tools.map((tool) => (
                  <li key={tool.name}>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-control inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-fg-muted transition-colors hover:border-line-strong hover:text-fg"
                    >
                      {tool.monochrome ? (
                        <span
                          aria-hidden="true"
                          className="block size-5 shrink-0 bg-fg [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
                          style={iconMaskStyle(tool.icon)}
                        />
                      ) : (
                        <img
                          src={tool.icon}
                          alt=""
                          width="20"
                          height="20"
                          loading="lazy"
                          decoding="async"
                          className="size-5 shrink-0 object-contain"
                        />
                      )}
                      {tool.name}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
