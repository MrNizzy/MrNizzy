import { ConnectSection } from './components/ConnectSection';
import { DesktopSideNav } from './components/DesktopSideNav';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { OffClockSection } from './components/OffClockSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { SiteHeader } from './components/SiteHeader';
import { TechStackSection } from './components/TechStackSection';

export default function App() {
  return (
    <div id="top" className="relative min-h-svh bg-canvas xl:pl-56">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
      >
        Skip to content
      </a>

      <DesktopSideNav />
      <SiteHeader />

      <main id="main">
        <HeroSection />

        <div className="mx-auto grid max-w-6xl gap-16 px-4 py-14 sm:gap-20 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <ExperienceSection />
          <SelectedWorkSection />
          <TechStackSection />
          <OffClockSection />
          <ConnectSection />
        </div>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Designed and built by MrNizzy · 2026</p>
          <span aria-hidden="true" className="flex items-center gap-1.5">
            <span className="size-2 rounded-[2px] bg-accent" />
            <span className="size-2 rounded-[2px] bg-iris" />
            <span className="size-2 rounded-[2px] bg-accent" />
          </span>
        </div>
      </footer>
    </div>
  );
}
