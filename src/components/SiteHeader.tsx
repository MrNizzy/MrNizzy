import { NAV_LINKS } from '../data/home';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex w-fit items-center gap-2.5 rounded-full text-fg"
          aria-label="MrNizzy, back to top"
        >
          <img
            src="/mrnizzy-96.webp"
            alt=""
            width="32"
            height="32"
            className="size-8 rounded-full border border-line-strong object-cover"
            decoding="async"
          />
          <span className="font-display text-base font-bold tracking-[-0.02em]">
            MrNizzy
          </span>
        </a>

        <nav aria-label="Primary" className="xl:hidden">
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-fg-muted sm:gap-x-6 sm:text-[0.7rem]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm py-0.5 transition-colors hover:text-fg"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
