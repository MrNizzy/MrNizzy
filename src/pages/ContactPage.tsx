import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRightIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  MailIcon,
  MapPinIcon,
} from '../components/Icons';
import { SpotlightPanel } from '../components/SpotlightPanel';
import { CONTACT_CHANNELS, CONTACT_EMAIL } from '../data/home';

type CopyState = 'idle' | 'copied' | 'failed';

const COPY_FEEDBACK_MS = 2000;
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
      ? 'Email address copied to clipboard'
      : copyState === 'failed'
        ? 'Copy failed'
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
      className="relative mx-auto w-full max-w-5xl px-4 pt-32 pb-20 sm:px-6 sm:pt-36 lg:px-8"
    >
      <div className="grid gap-8 sm:gap-10">
        <header className="grid gap-5">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="flex items-center gap-1">
              <span className="size-2 rounded-[2px] bg-accent" />
              <span className="size-2 rounded-[2px] bg-iris" />
              <span className="size-2 rounded-[2px] bg-accent/50" />
            </span>
            <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-fg-subtle">
              05 / Contact
            </span>
          </div>

          <div className="grid gap-4">
            <h1
              id="contact-title"
              className="font-display text-[clamp(2.75rem,9vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.04em] text-balance text-fg"
            >
              Contact
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
              Have a project in mind or a question about Angular or NestJS? Pick
              the channel that works best for you.
            </p>
            <p className="flex items-center gap-1.5 text-sm text-fg-subtle">
              <MapPinIcon className="size-4 shrink-0" />
              <span>Based in Colombia (UTC−5)</span>
            </p>
          </div>
        </header>

        <SpotlightPanel
          className="relative rounded-card border border-accent/50 p-6 sm:p-8"
          spotlightColor="#f472b6"
          spotlightSize={420}
          intensity={0.18}
          borderGlow={0.75}
        >
          <div className="grid min-w-0 gap-6">
            <div className="grid min-w-0 gap-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-accent">
                  Email is the fastest way to reach me
                </p>
                <span
                  aria-hidden="true"
                  className="flex shrink-0 items-center gap-1"
                >
                  <span className="size-2 rounded-[2px] bg-accent" />
                  <span className="size-2 rounded-[2px] bg-iris" />
                  <span className="size-2 rounded-[2px] bg-fg-subtle" />
                </span>
              </div>
              <p className="font-display text-[clamp(1.5rem,4vw,2.5rem)] leading-tight font-bold tracking-[-0.03em] break-all text-fg select-all">
                {CONTACT_EMAIL}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-transparent bg-accent-fill px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-fill-hover sm:w-auto"
              >
                {copyState === 'copied' ? (
                  <CheckIcon className="size-4 shrink-0" />
                ) : copyState === 'failed' ? (
                  <CloseIcon className="size-4 shrink-0" />
                ) : (
                  <CopyIcon className="size-4 shrink-0" />
                )}
                <span>
                  {copyState === 'copied'
                    ? 'Copied'
                    : copyState === 'failed'
                      ? 'Copy failed'
                      : 'Copy email'}
                </span>
              </button>

              <a
                href={MAILTO_HREF}
                className="glass-control inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-white/10 sm:w-auto"
              >
                <MailIcon className="size-4 shrink-0" />
                <span>Write an email</span>
              </a>
            </div>

            <span
              className="sr-only"
              aria-live="polite"
              aria-atomic="true"
            >
              {copyAnnouncement}
            </span>
          </div>
        </SpotlightPanel>

        <section aria-labelledby="channels-title" className="grid gap-4">
          <h2
            id="channels-title"
            className="font-display text-2xl font-bold tracking-[-0.03em] text-fg sm:text-3xl"
          >
            Other channels
          </h2>

          <ul role="list" className="grid gap-4 md:grid-cols-3 md:gap-5">
            {CONTACT_CHANNELS.map((channel) => (
              <li key={channel.name} className="flex min-w-0">
                <SpotlightPanel className="h-full w-full rounded-card">
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full min-h-40 w-full flex-col gap-4 rounded-card p-5 outline-2 outline-transparent transition-colors focus-visible:outline-accent focus-visible:[outline-offset:-4px] sm:p-6"
                  >
                    <span className="flex w-full items-start justify-between gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas p-2.5">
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
                      <ArrowUpRightIcon className="size-4 shrink-0 text-fg-subtle transition-colors group-hover:text-accent" />
                    </span>

                    <span className="grid gap-1">
                      <span className="font-display text-lg font-bold tracking-[-0.02em] text-fg">
                        {channel.name}
                      </span>
                      <span className="text-sm leading-relaxed text-fg-muted">
                        {channel.purpose}
                      </span>
                    </span>

                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </SpotlightPanel>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            to="/"
            className="glass-control inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-fg-subtle hover:bg-white/10"
          >
            <span aria-hidden="true">←</span>
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
