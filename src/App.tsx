import { useEffect, useMemo, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { AmbientBackground } from './components/AmbientBackground';
import { BackToTopButton } from './components/BackToTopButton';
import { CommandPalette } from './components/CommandPalette';
import { SearchIcon } from './components/Icons';
import StaggeredMenu from './components/reactbits/StaggeredMenu';
import { isStaggeredMenuOpen } from './search/modalLayer';
import { SOCIAL_ITEMS, getMenuItems } from './data/home';
import { RouteMetadata } from './seo/RouteMetadata';
import { localized, useI18n } from './i18n';
import { THEME_PALETTES } from './theme/theme';
import { useTheme } from './theme/ThemeContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CvPage } from './pages/CvPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { NowPage } from './pages/NowPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProjectCaseStudyPage } from './pages/ProjectCaseStudyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResourcesPage } from './pages/ResourcesPage';

const APP_COPY = {
  skipToContent: localized('Skip to content', 'Saltar al contenido'),
  builtBy: localized(
    'Designed and built by MrNizzy · 2026',
    'Diseñado y construido por MrNizzy · 2026',
  ),
  footerNav: localized('Footer', 'Pie de página'),
  about: localized('About', 'Sobre mí'),
  privacy: localized('Privacy', 'Privacidad'),
  search: localized('Search', 'Buscar'),
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const { language, t } = useI18n();
  const { resolved } = useTheme();
  const palette = THEME_PALETTES[resolved];
  const isHome = pathname === '/';
  const menuItems = useMemo(() => getMenuItems(language), [language]);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey)) return;
      if (event.key.toLowerCase() !== 'k') return;
      if (isStaggeredMenuOpen()) return;
      event.preventDefault();
      setSearchOpen((open) => !open);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div id="top" className="relative flex min-h-svh flex-col bg-canvas">
      <AmbientBackground variant={isHome ? 'home' : 'page'} />

      <a
        href="#main"
        className="sr-only print:hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
      >
        {t(APP_COPY.skipToContent)}
      </a>

      <ScrollToTop />
      <RouteMetadata />

      <StaggeredMenu
        position="right"
        isFixed={true}
        logoUrl="/mrnizzy-96.webp"
        logoText="MrNizzy"
        colors={[palette.iris, palette.accentFill]}
        accentColor={palette.accent}
        menuButtonColor={palette.fg}
        openMenuButtonColor={palette.fg}
        changeMenuColorOnOpen={false}
        displaySocials={true}
        displayItemNumbering={true}
        closeOnClickAway={true}
        className="staggered-menu"
        items={menuItems}
        socialItems={SOCIAL_ITEMS}
        onSearch={() => setSearchOpen(true)}
      />

      <main id="main" className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/now" element={<NowPage />} />
          <Route path="/cv" element={<CvPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="relative z-10 border-t border-line print:hidden">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 pt-8 pb-24 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-8 lg:px-8">
          <p>{t(APP_COPY.builtBy)}</p>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <nav aria-label={t(APP_COPY.footerNav)}>
              <ul className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.12em]">
                <li>
                  <Link to="/about" className="rounded-sm transition-colors hover:text-fg">
                    {t(APP_COPY.about)}
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="rounded-sm transition-colors hover:text-fg">
                    {t(APP_COPY.privacy)}
                  </Link>
                </li>
              </ul>
            </nav>
            <span aria-hidden="true" className="flex items-center gap-1.5">
              <span className="size-2 rounded-[2px] bg-accent" />
              <span className="size-2 rounded-[2px] bg-iris" />
              <span className="size-2 rounded-[2px] bg-accent" />
            </span>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => setSearchOpen(true)}
        aria-label={t(APP_COPY.search)}
        title={t(APP_COPY.search)}
        className="glass-control print:hidden fixed bottom-5 left-5 z-30 grid size-11 min-h-11 min-w-11 cursor-pointer place-items-center rounded-full border border-line-strong text-fg shadow-[var(--ds-shadow-soft)] transition-colors hover:border-accent/60 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent sm:bottom-7 sm:left-7 sm:hidden"
        style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <SearchIcon className="size-5" />
      </button>

      <BackToTopButton />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </div>
  );
}
