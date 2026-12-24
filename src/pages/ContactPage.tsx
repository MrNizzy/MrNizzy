import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import GlyphLottery from '../components/GlyphLottery';
import StarBorder from '../components/reactbits/StarBorder';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
} from '../components/Icons';
import { CONTACT_EMAIL, getContactChannels } from '../data/home';
import { localized, useI18n } from '../i18n';

type CopyState = 'idle' | 'copied' | 'failed';

const COPY_FEEDBACK_MS = 2000;

const CONTACT_COPY = {
  eyebrow: localized('05 / Contact', '05 / Contacto'),
  title: localized('Contact', 'Contacto'),
  description: localized(
    'Have a project in mind or a question about Angular or NestJS? Pick the channel that works best for you.',
    '¿Tienes un proyecto en mente o alguna pregunta sobre Angular o NestJS? Elige el canal que mejor te funcione.',
  ),
  location: localized(
    'Based in Colombia (UTC−5)',
    'Ubicado en Colombia (UTC−5)',
  ),
  emailLabel: localized(
    'Email is the fastest way to reach me',
    'El correo es la vía más rápida para contactarme',
  ),
  mailtoHint: localized(
    'Opens your mail app with the subject “Hello Brallan”.',
    'Abre tu aplicación de correo con el asunto “Hello Brallan”.',
  ),
  emailMe: localized('Email me', 'Escríbeme'),
  copyEmail: localized('Copy email', 'Copiar correo'),
  copied: localized('Copied', 'Copiado'),
  copyFailed: localized('Copy failed', 'Error al copiar'),
  copiedAnnouncement: localized(
    'Email address copied to clipboard',
    'Correo copiado al portapapeles',
  ),
  failedAnnouncement: localized('Copy failed', 'Error al copiar'),
  otherChannels: localized('Other channels', 'Otros canales'),
  external: localized('external ↗', 'externo ↗'),
  socialChannels: localized('Social channels', 'Canales sociales'),
  opensNewTab: localized(
    ' (opens in a new tab)',
    ' (se abre en una pestaña nueva)',
  ),
  backToHome: localized('Back to home', 'Volver al inicio'),
};
const MAILTO_SUBJECT = 'Hello Brallan';
const MAILTO_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(MAILTO_SUBJECT)}`;

function fallbackCopy(text: string): boolean {
  if (typeof document === 'undefined') return false;

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);

  try {
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

async function copyText(text: string): Promise<boolean> {
  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.clipboard?.writeText === 'function'
  ) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Some browsers deny the async clipboard API; try the legacy fallback.
    }
  }

  return fallbackCopy(text);
}

export function ContactPage() {
  const { language, t } = useI18n();
  const channels = getContactChannels(language);
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
    };
  }, []);

  const copyAnnouncement =
    copyState === 'copied'
      ? t(CONTACT_COPY.copiedAnnouncement)
      : copyState === 'failed'
        ? t(CONTACT_COPY.failedAnnouncement)
        : '';

  const handleCopyEmail = async () => {
    const copied = await copyText(CONTACT_EMAIL);
    if (!mountedRef.current) return;

    setCopyState(copied ? 'copied' : 'failed');

    if (resetTimerRef.current !== null) {
      clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = setTimeout(() => {
      resetTimerRef.current = null;
      if (mountedRef.current) setCopyState('idle');
    }, COPY_FEEDBACK_MS);
  };

  return (
    <section
      aria-labelledby="contact-title"
      className="relative mx-auto w-full max-w-6xl px-4 pt-32 pb-24 sm:px-6 sm:pt-36 lg:px-8"
    >
      <header className="grid gap-5">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex items-center gap-1">
            <span className="size-2 rounded-[2px] bg-accent" />
            <span className="size-2 rounded-[2px] bg-iris" />
            <span className="size-2 rounded-[2px] bg-accent/50" />
          </span>
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
            {t(CONTACT_COPY.eyebrow)}
          </span>
        </div>

        <div className="grid gap-4">
          <h1
            id="contact-title"
            aria-label={t(CONTACT_COPY.title)}
            className="font-display text-fg pb-[0.16em]"
          >
            <GlyphLottery
              text={t(CONTACT_COPY.title)}
              color="#f4f4f5"
              accentColor="#f472b6"
              spinSpeed={16}
              duration={0.6}
              stagger={0.055}
              brake={0.55}
              bounce={0.45}
              blur={0.6}
              fade={0.7}
              flash={0.6}
              trigger="mount"
              clickToSpin
              fontSize="clamp(3.2rem, 11vw, 8rem)"
              fontWeight={700}
              letterSpacing="0.04em"
              lineHeight={1}
              align="left"
              className="max-w-full"
              ariaLabel={t(CONTACT_COPY.title)}
            />
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {t(CONTACT_COPY.description)}
          </p>
          <p className="flex items-center gap-1.5 text-sm text-fg-subtle">
            <MapPinIcon className="size-4 shrink-0" />
            <span>{t(CONTACT_COPY.location)}</span>
          </p>
        </div>
      </header>

      <section
        aria-labelledby="direct-email-title"
        className="relative mt-10 border-y border-line py-8 sm:mt-12 sm:py-10"
      >
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 h-px w-16 bg-accent sm:w-24"
        />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
          <div className="grid min-w-0 gap-3">
            <p
              id="direct-email-title"
              className="flex items-center gap-2 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-accent"
            >
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-[2px] bg-accent"
              />
              {t(CONTACT_COPY.emailLabel)}
            </p>

            <a
              href={MAILTO_HREF}
              className="block w-fit max-w-full break-all font-display text-[clamp(1.65rem,5.4vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.04em] text-fg transition-colors select-all hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
            >
              {CONTACT_EMAIL}
            </a>

            <p className="text-sm text-fg-subtle">
              {t(CONTACT_COPY.mailtoHint)}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
            <StarBorder
              as="a"
              href={MAILTO_HREF}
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
              {t(CONTACT_COPY.emailMe)}
            </StarBorder>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="glass-control inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent sm:w-auto"
            >
              {copyState === 'copied' ? (
                <CheckIcon className="size-4 shrink-0" />
              ) : copyState === 'failed' ? (
                <CloseIcon className="size-4 shrink-0" />
              ) : (
                <CopyIcon className="size-4 shrink-0" />
              )}
              <span>
                {t(
                  copyState === 'copied'
                    ? CONTACT_COPY.copied
                    : copyState === 'failed'
                      ? CONTACT_COPY.copyFailed
                      : CONTACT_COPY.copyEmail,
                )}
              </span>
            </button>
          </div>
        </div>

        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {copyAnnouncement}
        </span>
      </section>

      <section aria-labelledby="channels-title" className="mt-12 sm:mt-14">
        <div className="flex items-end justify-between gap-4">
          <h2
            id="channels-title"
            className="font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
          >
            {t(CONTACT_COPY.otherChannels)}
          </h2>
          <span
            aria-hidden="true"
            className="flex shrink-0 items-center gap-2 pb-1 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle"
          >
            {t(CONTACT_COPY.external)}
          </span>
        </div>

        <ul
          role="list"
          aria-label={t(CONTACT_COPY.socialChannels)}
          className="mt-5 border-t border-line"
        >
          {channels.map((channel, index) => (
            <li key={channel.name} className="border-b border-line">
              <a
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group -mx-3 grid grid-cols-[auto_auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl px-3 py-5 transition-colors hover:bg-surface/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-5 sm:py-6"
              >
                <span
                  aria-hidden="true"
                  className="font-mono text-[0.68rem] font-semibold tabular-nums text-accent"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas p-2"
                >
                  <img
                    src={channel.icon}
                    alt=""
                    width="24"
                    height="24"
                    loading="lazy"
                    decoding="async"
                    className="size-full object-contain"
                  />
                </span>

                <span className="grid min-w-0 gap-0.5">
                  <span className="font-display text-xl font-semibold text-fg transition-colors group-hover:text-accent sm:text-2xl">
                    {channel.name}
                  </span>
                  <span className="text-sm text-fg-muted">
                    {channel.purpose}
                  </span>
                </span>

                <ArrowUpRightIcon className="size-4 shrink-0 text-fg-subtle transition-colors group-hover:text-accent" />
                <span className="sr-only">
                  {t(CONTACT_COPY.opensNewTab)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Link
          to="/"
          className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-white/10"
        >
          <span aria-hidden="true">←</span>
          {t(CONTACT_COPY.backToHome)}
        </Link>
      </div>
    </section>
  );
}
