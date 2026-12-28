import StarBorder from './reactbits/StarBorder';
import { SpotlightPanel } from './SpotlightPanel';
import { CONTACT_EMAIL, getContactChannels } from '../data/home';
import { localized, useI18n } from '../i18n';
import { ArrowUpRightIcon, MailIcon } from './Icons';

const CONNECT_COPY = {
  eyebrow: localized('05 / Arrivals', '05 / Llegadas'),
  title: localized('Connect', 'Conectemos'),
  description: localized(
    'Email is the fastest way to reach me. You can also find me on these platforms.',
    'El correo es la forma más rápida de contactarme. También puedes encontrarme en estas plataformas.',
  ),
  emailMe: localized('Email me', 'Escríbeme'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
};

export function ConnectSection() {
  const { language, t } = useI18n();
  const channels = getContactChannels(language);

  return (
    <section id="connect" aria-labelledby="connect-title" className="scroll-mt-24">
      <SpotlightPanel
        className="relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8 lg:p-10"
        spotlightColor="var(--ds-accent)"
        spotlightSize={460}
        intensity={0.16}
        borderGlow={0.7}
      >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-5 right-5 flex items-center gap-1"
      >
        <span className="size-2 rounded-[2px] bg-accent" />
        <span className="size-2 rounded-[2px] bg-iris" />
        <span className="size-2 rounded-[2px] bg-fg-subtle" />
      </span>

      <div className="grid gap-8">
        <div className="grid gap-3">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className="size-2 rounded-[2px] bg-accent" />
              <span className="size-2 rounded-[2px] bg-iris" />
            </span>
            <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
              {t(CONNECT_COPY.eyebrow)}
            </span>
          </div>
          <h2
            id="connect-title"
            className="font-display text-4xl font-bold tracking-[-0.04em] text-fg sm:text-5xl"
          >
            {t(CONNECT_COPY.title)}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-fg-muted">
            {t(CONNECT_COPY.description)}
          </p>
        </div>

        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <StarBorder
            as="a"
            href={`mailto:${CONTACT_EMAIL}`}
            color="#fbcfe8"
            trailColor="#f472b6"
            duration={3.4}
            thickness={1.5}
            radius={999}
            trailLength={0.35}
            stars={2}
            glow={0.7}
            direction="clockwise"
            hover="lap"
            clickPulse
            theme="dark"
            backgroundColor="#db2777"
            textColor="#ffffff"
            borderColor="rgba(255, 255, 255, 0.28)"
            className="w-full px-7 py-3.5 text-base font-semibold sm:w-auto"
          >
            <MailIcon className="size-5" />
            {t(CONNECT_COPY.emailMe)}
          </StarBorder>
          <span className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-fg-subtle">
            {CONTACT_EMAIL}
          </span>
        </div>

        <ul role="list" className="grid gap-2 sm:grid-cols-2 sm:gap-3">
          {channels.map((channel) => (
            <li key={channel.name}>
              <a
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-control group flex h-full items-center gap-3 rounded-2xl border border-line px-4 py-3 transition-colors hover:border-[var(--ds-card-hover-border)] hover:bg-[var(--ds-card-hover-bg)]"
              >
                <img
                  src={channel.icon}
                  alt=""
                  width="24"
                  height="24"
                  loading="lazy"
                  decoding="async"
                  className={`size-6 shrink-0 object-contain${channel.monochrome ? ' monochrome-icon' : ''}`}
                />
                <span className="grid min-w-0 flex-1 gap-0.5">
                  <span className="font-semibold text-fg">{channel.name}</span>
                  <span className="truncate text-xs text-fg-subtle">
                    {channel.purpose}
                  </span>
                </span>
                <ArrowUpRightIcon className="size-4 shrink-0 text-fg-subtle transition-colors group-hover:text-[var(--ds-card-hover-fg)]" />
                <span className="sr-only">{t(CONNECT_COPY.opensNewTab)}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      </SpotlightPanel>
    </section>
  );
}
