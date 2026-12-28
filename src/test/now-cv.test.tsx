import type { ReactElement } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  CV_CERTIFICATIONS,
  CV_EDUCATION,
  CV_EXPERIENCE,
  CV_LANGUAGES,
  CV_PROFILE,
  CV_SELECTED_PROJECTS,
  CV_SKILLS,
} from '../data/cv';
import { LanguageProvider } from '../i18n';
import { CvPage } from '../pages/CvPage';
import { NowPage } from '../pages/NowPage';
import { SITE_ORIGIN, resolvePageMetadata } from '../seo/siteMeta';
import { ThemeProvider } from '../theme/ThemeProvider';

function mockMatchMedia() {
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => false,
      }) as MediaQueryList,
  );
}

function renderWithProviders(ui: ReactElement) {
  return render(
    <MemoryRouter>
      <LanguageProvider>
        <ThemeProvider>{ui}</ThemeProvider>
      </LanguageProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  mockMatchMedia();
});

afterEach(() => {
  vi.restoreAllMocks();
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('CV data', () => {
  it('includes four complete roles with localized copy', () => {
    expect(CV_EXPERIENCE).toHaveLength(4);
    expect(CV_EXPERIENCE.map((role) => role.company)).toEqual([
      'WittyPlus',
      'Independent',
      'WebCloster S.A.S.',
      'Lt-Automation',
    ]);

    for (const role of CV_EXPERIENCE) {
      expect(role.position.en.trim().length).toBeGreaterThan(0);
      expect(role.position.es.trim().length).toBeGreaterThan(0);
      expect(role.period.en.trim().length).toBeGreaterThan(0);
      expect(role.period.es.trim().length).toBeGreaterThan(0);
      expect(role.highlights.en.length).toBeGreaterThan(0);
      expect(role.highlights.es.length).toBeGreaterThan(0);
    }

    expect(CV_PROFILE.name).toBe('Brallan Hernandez');
    expect(CV_PROFILE.role.en).toContain('Systems Engineer');
    expect(CV_PROFILE.role.es).toContain('Ingeniero de Sistemas');
  });

  it('includes education, certification, skills and languages', () => {
    expect(CV_EDUCATION).toHaveLength(1);
    expect(CV_EDUCATION[0].institution).toBe('Universidad del Valle');
    expect(CV_EDUCATION[0].degree.en).toBe('Systems Engineering');
    expect(CV_EDUCATION[0].degree.es).toBe('Ingeniería de Sistemas');
    expect(CV_EDUCATION[0].thesis?.en).toContain('Invessoft');
    expect(CV_EDUCATION[0].period.en).toContain('2017');
    expect(CV_EDUCATION[0].period.en).toContain('2024');

    expect(CV_CERTIFICATIONS).toHaveLength(1);
    expect(CV_CERTIFICATIONS[0].name.en).toBe('Agile Software Development');
    expect(CV_CERTIFICATIONS[0].issuer).toBe('University of Minnesota');
    expect(CV_CERTIFICATIONS[0].year).toBe('2020');

    expect(CV_SKILLS.length).toBeGreaterThanOrEqual(6);
    const skillNames = CV_SKILLS.flatMap((group) => group.items.en);
    expect(skillNames).toEqual(
      expect.arrayContaining([
        'Angular',
        'TypeScript',
        'NestJS',
        'Kotlin',
        'Jetpack Compose',
        'PostgreSQL',
        'Git',
      ]),
    );
    for (const group of CV_SKILLS) {
      expect(group.label.en.trim().length).toBeGreaterThan(0);
      expect(group.label.es.trim().length).toBeGreaterThan(0);
      expect(group.items.en.length).toBeGreaterThan(0);
      expect(group.items.es.length).toBeGreaterThan(0);
    }

    expect(CV_LANGUAGES).toHaveLength(2);
    expect(CV_LANGUAGES[0].name.en).toBe('Spanish');
    expect(CV_LANGUAGES[0].level.en).toBe('Native');
    expect(CV_LANGUAGES[1].name.en).toBe('English');
    expect(CV_LANGUAGES[1].level.en).toContain('B1');
  });

  it('includes the verified selected projects and no phone number', () => {
    expect(CV_SELECTED_PROJECTS.map((project) => project.title)).toEqual([
      'Sprintaria',
      'Froggy Cam',
      'Código de Policía',
      'Código de Tránsito',
      'Calendario Festivo',
      'Promediar',
      'ngx-icons-extra',
    ]);
    const serialized = JSON.stringify({
      CV_PROFILE,
      CV_EXPERIENCE,
      CV_EDUCATION,
      CV_CERTIFICATIONS,
      CV_SKILLS,
      CV_LANGUAGES,
      CV_SELECTED_PROJECTS,
    });
    expect(serialized).not.toMatch(/\+57|304\s*349\s*7512/);
  });
});

describe('Now and CV metadata', () => {
  it('resolves localized metadata with canonical URLs and no robots override', () => {
    const nowEn = resolvePageMetadata('/now', 'en');
    expect(nowEn).toMatchObject({
      kind: 'now',
      title: 'Now | MrNizzy',
      canonical: `${SITE_ORIGIN}/now`,
      robots: null,
    });
    expect(nowEn.jsonLd['@graph'].map((node) => node['@type'])).toEqual([
      'Person',
      'WebSite',
      'WebPage',
    ]);

    const nowEs = resolvePageMetadata('/now', 'es');
    expect(nowEs).toMatchObject({
      kind: 'now',
      title: 'Ahora | MrNizzy',
      canonical: `${SITE_ORIGIN}/now`,
      robots: null,
    });

    const cvEn = resolvePageMetadata('/cv', 'en');
    expect(cvEn).toMatchObject({
      kind: 'cv',
      title: 'CV | MrNizzy',
      canonical: `${SITE_ORIGIN}/cv`,
      robots: null,
    });
    expect(cvEn.description.length).toBeGreaterThan(0);
    expect(cvEn.jsonLd['@graph'].map((node) => node['@type'])).toEqual([
      'Person',
      'WebSite',
      'WebPage',
    ]);

    const cvEs = resolvePageMetadata('/cv', 'es');
    expect(cvEs).toMatchObject({
      kind: 'cv',
      title: 'CV | MrNizzy',
      canonical: `${SITE_ORIGIN}/cv`,
      robots: null,
    });
    expect(cvEs.description).not.toBe(cvEn.description);
  });
});

describe('CvPage', () => {
  it('renders a semantic CV with actions, PDF link and print button', () => {
    const printSpy = vi
      .spyOn(window, 'print')
      .mockImplementation(() => undefined);
    renderWithProviders(<CvPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Brallan Hernandez' }),
    ).toBeInTheDocument();
    for (const heading of [
      'Experience',
      'Education',
      'Certification',
      'Skills',
      'Languages',
      'Selected projects',
    ]) {
      expect(
        screen.getByRole('heading', { level: 2, name: heading }),
      ).toBeInTheDocument();
    }

    const pdfLink = screen.getByRole('link', { name: /Download CV/i });
    expect(pdfLink).toHaveAttribute('href', '/cv-brallan-hernandez.pdf');
    expect(pdfLink).toHaveAttribute('download');
    expect(pdfLink).toHaveAttribute('type', 'application/pdf');

    const printButton = screen.getByRole('button', {
      name: /Print \/ Save PDF/i,
    });
    fireEvent.click(printButton);
    expect(printSpy).toHaveBeenCalledTimes(1);

    expect(
      screen.getByRole('link', { name: /Back to home/i }),
    ).toHaveAttribute('href', '/');
  });

  it('localizes the CV and uses the Spanish PDF path', () => {
    window.localStorage.setItem('lang', 'es');
    renderWithProviders(<CvPage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Brallan Hernandez',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Experiencia' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Habilidades' }),
    ).toBeInTheDocument();

    const pdfLink = screen.getByRole('link', { name: /Descargar CV/i });
    expect(pdfLink).toHaveAttribute(
      'href',
      '/cv-brallan-hernandez-es.pdf',
    );

    expect(
      screen.getByRole('button', { name: /Imprimir \/ Guardar PDF/i }),
    ).toBeInTheDocument();
  });
});

describe('NowPage', () => {
  it('renders the current focus, recent role and verified links', () => {
    renderWithProviders(<NowPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Now' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/offline-first Android apps/i)).toBeInTheDocument();
    expect(screen.getByText(/Kotlin and Jetpack Compose/i)).toBeInTheDocument();
    expect(screen.getByText(/WittyPlus/i)).toBeInTheDocument();
    expect(screen.getByText(/December 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/open-source/i)).toBeInTheDocument();
    expect(screen.getByText(/writing/i)).toBeInTheDocument();

    expect(
      screen.getByRole('link', { name: 'View projects' }),
    ).toHaveAttribute('href', '/projects');
    expect(
      screen.getByRole('link', { name: /ngx-icons-extra on npm/i }),
    ).toHaveAttribute(
      'href',
      'https://www.npmjs.com/package/ngx-icons-extra',
    );
    expect(
      screen.getByRole('link', { name: /Resources & articles/i }),
    ).toHaveAttribute('href', '/resources');
  });

  it('renders in Spanish and does not promise availability or expose a phone number', () => {
    window.localStorage.setItem('lang', 'es');
    const { container } = renderWithProviders(<NowPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Ahora' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Ver proyectos' }),
    ).toHaveAttribute('href', '/projects');
    expect(container.textContent).not.toMatch(/disponible para|available for/i);
    expect(container.textContent).not.toMatch(/\+57|304\s*349\s*7512/);
  });
});
