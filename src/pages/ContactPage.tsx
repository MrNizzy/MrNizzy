import { CONTACT_CHANNELS, CONTACT_EMAIL } from '../data/home';
import { PlaceholderPage } from './PlaceholderPage';

export function ContactPage() {
  return (
    <PlaceholderPage
      title="Contact"
      description="Email mr.nizzy@proton.me or reach out on LinkedIn, GitHub and YouTube."
    >
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        <li>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="glass-control flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent/60 hover:bg-accent/10"
          >
            <span>Email</span>
            <span className="font-mono text-xs font-medium tracking-tight text-fg-muted">
              {CONTACT_EMAIL}
            </span>
          </a>
        </li>
        {CONTACT_CHANNELS.map((channel) => (
          <li key={channel.name}>
            <a
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-control flex items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3 text-sm font-semibold text-fg transition-colors hover:border-accent/60 hover:bg-accent/10"
            >
              <span>{channel.name}</span>
              <span aria-hidden="true" className="text-accent">
                ↗
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </PlaceholderPage>
  );
}
