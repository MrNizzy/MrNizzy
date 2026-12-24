import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import { AmbientBackground } from './components/AmbientBackground';
import StaggeredMenu from './components/reactbits/StaggeredMenu';
import { MENU_ITEMS, SOCIAL_ITEMS } from './data/home';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ResourcesPage } from './pages/ResourcesPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div id="top" className="relative flex min-h-svh flex-col bg-canvas">
      <AmbientBackground variant={isHome ? 'home' : 'page'} />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-canvas"
      >
        Skip to content
      </a>

      <ScrollToTop />

      <StaggeredMenu
        position="right"
        isFixed={true}
        logoUrl="/mrnizzy-96.webp"
        logoText="MrNizzy"
        colors={['#7c3aed', '#db2777']}
        accentColor="#f472b6"
        menuButtonColor="#f4f4f5"
        openMenuButtonColor="#f4f4f5"
        changeMenuColorOnOpen={false}
        displaySocials={true}
        displayItemNumbering={true}
        closeOnClickAway={true}
        className="staggered-menu"
        items={MENU_ITEMS}
        socialItems={SOCIAL_ITEMS}
      />

      <main id="main" className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="relative z-10 border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-fg-subtle sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Designed and built by MrNizzy · 2026</p>
          <div className="flex items-center justify-between gap-6 sm:justify-end">
            <nav aria-label="Footer">
              <ul className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.12em]">
                <li>
                  <Link to="/about" className="rounded-sm transition-colors hover:text-fg">
                    About
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="rounded-sm transition-colors hover:text-fg">
                    Privacy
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
    </div>
  );
}
