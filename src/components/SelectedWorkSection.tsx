import PixelCard from './reactbits/PixelCard';
import { SELECTED_WORK } from '../data/home';
import { localized, useI18n } from '../i18n';
import { THEME_PALETTES } from '../theme/theme';
import { useTheme } from '../theme/ThemeContext';
import { ArrowUpRightIcon } from './Icons';
import { SectionHeading } from './SectionHeading';

const WORK_COPY = {
  index: localized('02 / Departures', '02 / Salidas'),
  title: localized('Selected work', 'Proyectos destacados'),
  description: localized(
    "Projects I'm building, from a published Angular library to an Android app in private development.",
    'Proyectos que estoy construyendo, desde una librería Angular publicada hasta una app Android en desarrollo privado.',
  ),
  privateBuild: localized('Android · private build', 'Android · versión privada'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
};

export function SelectedWorkSection() {
  const { t } = useI18n();
  const { resolved } = useTheme();
  const palette = THEME_PALETTES[resolved];

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-24">
      <div className="grid gap-8">
        <SectionHeading
          id="work-title"
          index={t(WORK_COPY.index)}
          title={t(WORK_COPY.title)}
          description={t(WORK_COPY.description)}
        />

        <ul className="grid gap-4 md:grid-cols-2 md:gap-6" role="list">
          {SELECTED_WORK.map((project, index) => {
            const isPrivate = project.links.length === 0;

            return (
              <li key={project.title} className="grid">
                <PixelCard
                  variant="pink"
                  trigger="click"
                  theme={resolved}
                  radius={24}
                  colors={
                    index === 0
                      ? ['#fbcfe8', palette.accent, palette.iris]
                      : ['#c4b5fd', palette.iris, palette.accentFill]
                  }
                  glowColor={index === 0 ? palette.accent : palette.iris}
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
                          {t(project.status)}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-fg/[0.04] px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-[2px] bg-iris"
                          />
                          {t(project.status)}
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
                      {t(project.description)}
                    </p>

                    {project.links.length > 0 ? (
                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                        {project.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="glass-control inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-semibold text-fg transition-colors hover:bg-fg/10"
                          >
                            {t(link.text)}
                            <ArrowUpRightIcon className="size-4" />
                            <span className="sr-only">{t(WORK_COPY.opensNewTab)}</span>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-auto flex items-center gap-2 pt-2 font-mono text-[0.65rem] font-medium uppercase tracking-[0.16em] text-fg-subtle">
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-[2px] bg-iris"
                        />
                        {t(WORK_COPY.privateBuild)}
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
