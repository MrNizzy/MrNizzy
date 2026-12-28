import type { ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PROJECTS } from '../data/projects';
import { RESOURCES } from '../data/resources';
import { LanguageProvider } from '../i18n';
import { ProjectCaseStudyPage } from '../pages/ProjectCaseStudyPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { ResourcesPage } from '../pages/ResourcesPage';
import { ThemeProvider } from '../theme/ThemeProvider';

vi.mock('../components/GlyphLottery', () => ({
  default: ({ text }: { text: string }) => <span>{text}</span>,
}));

vi.mock('../components/SpotlightPanel', () => ({
  SpotlightPanel: ({
    children,
    className,
  }: {
    children?: ReactNode;
    className?: string;
  }) => <div className={className}>{children}</div>,
}));

afterEach(() => {
  window.localStorage.clear();
});

function LocationProbe() {
  const location = useLocation();
  return (
    <div data-testid="location">{`${location.pathname}${location.search}`}</div>
  );
}

function currentLocation() {
  return screen.getByTestId('location').textContent ?? '';
}

function currentSearchParams() {
  const [, query = ''] = currentLocation().split('?');
  return new URLSearchParams(query);
}

function renderRoutes(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <LanguageProvider>
        <ThemeProvider>
          <Routes>
            <Route
              path="/projects"
              element={
                <>
                  <ProjectsPage />
                  <LocationProbe />
                </>
              }
            />
            <Route
              path="/projects/:slug"
              element={
                <>
                  <ProjectCaseStudyPage />
                  <LocationProbe />
                </>
              }
            />
            <Route
              path="/resources"
              element={
                <>
                  <ResourcesPage />
                  <LocationProbe />
                </>
              }
            />
          </Routes>
        </ThemeProvider>
      </LanguageProvider>
    </MemoryRouter>,
  );
}

describe('ProjectsPage URL category state', () => {
  it('stores the selected category in the URL and preserves unrelated params', () => {
    renderRoutes('/projects?foo=bar');

    const mobileButton = screen.getByRole('button', { name: /^Mobile,/ });
    fireEvent.click(mobileButton);

    expect(currentSearchParams().get('category')).toBe('Mobile');
    expect(currentSearchParams().get('foo')).toBe('bar');
    expect(mobileButton).toHaveAttribute('aria-pressed', 'true');

    const allButton = screen.getByRole('button', { name: /^All,/ });
    fireEvent.click(allButton);

    expect(currentSearchParams().has('category')).toBe(false);
    expect(currentSearchParams().get('foo')).toBe('bar');
    expect(allButton).toHaveAttribute('aria-pressed', 'true');
  });

  it('restores a valid category deep link and falls back to All for invalid values', () => {
    const { unmount } = renderRoutes('/projects?category=Mobile&foo=bar');

    expect(screen.getByRole('button', { name: /^Mobile,/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: /^All,/ })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(
      screen.getByRole('heading', { name: 'Sprintaria' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Invessoft' }),
    ).not.toBeInTheDocument();

    unmount();

    renderRoutes('/projects?category=NotARealCategory');

    expect(screen.getByRole('button', { name: /^All,/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(
      screen.getByRole('heading', { name: 'Invessoft' }),
    ).toBeInTheDocument();
  });

  it('preserves the search string on case-study links only', () => {
    renderRoutes('/projects?category=Mobile&foo=bar');

    const internalLinks = screen
      .getAllByRole('link')
      .filter((link) =>
        link.getAttribute('href')?.startsWith('/projects/sprintaria'),
      );
    expect(internalLinks.length).toBeGreaterThanOrEqual(3);
    for (const link of internalLinks) {
      expect(link).toHaveAttribute(
        'href',
        '/projects/sprintaria?category=Mobile&foo=bar',
      );
    }

    const externalLinks = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('href')?.startsWith('http'));
    expect(externalLinks.length).toBeGreaterThan(0);
    for (const link of externalLinks) {
      expect(link.getAttribute('href')).not.toContain('category=Mobile');
    }
  });
});

describe('ProjectCaseStudyPage navigation preserves URL search', () => {
  it('keeps the search string on back and prev/next links', () => {
    const current = PROJECTS[1];
    const previous = PROJECTS[0];
    const next = PROJECTS[2];

    renderRoutes(`/projects/${current.slug}?category=Mobile&foo=bar`);

    expect(
      screen.getByRole('link', { name: /Back to projects/i }),
    ).toHaveAttribute('href', '/projects?category=Mobile&foo=bar');
    expect(
      screen.getByRole('link', { name: /Previous project/i }),
    ).toHaveAttribute(
      'href',
      `/projects/${previous.slug}?category=Mobile&foo=bar`,
    );
    expect(
      screen.getByRole('link', { name: /Next project/i }),
    ).toHaveAttribute('href', `/projects/${next.slug}?category=Mobile&foo=bar`);
  });

  it('keeps the back link clean when there is no search string', () => {
    renderRoutes(`/projects/${PROJECTS[1].slug}`);

    expect(
      screen.getByRole('link', { name: /Back to projects/i }),
    ).toHaveAttribute('href', '/projects');
  });
});

describe('ResourcesPage URL filter state', () => {
  it('mirrors search, type, category and sort in the URL and preserves unrelated params', () => {
    renderRoutes('/resources?foo=bar');

    const searchInput = screen.getByRole('searchbox', { name: 'Search' });
    fireEvent.change(searchInput, { target: { value: 'angular' } });
    expect(currentSearchParams().get('q')).toBe('angular');
    expect(currentSearchParams().get('foo')).toBe('bar');
    expect(searchInput).toHaveValue('angular');

    const typeSelect = screen.getByLabelText('Type');
    fireEvent.change(typeSelect, { target: { value: 'Library' } });
    expect(currentSearchParams().get('type')).toBe('Library');
    expect(typeSelect).toHaveValue('Library');

    const categorySelect = screen.getByLabelText('Category');
    fireEvent.change(categorySelect, {
      target: { value: 'UI components' },
    });
    expect(currentSearchParams().get('category')).toBe('UI components');
    expect(categorySelect).toHaveValue('UI components');

    const sortSelect = screen.getByLabelText('Sort');
    fireEvent.change(sortSelect, { target: { value: 'Newest' } });
    expect(currentSearchParams().get('sort')).toBe('Newest');
    expect(sortSelect).toHaveValue('Newest');
    expect(currentSearchParams().get('foo')).toBe('bar');

    fireEvent.change(searchInput, { target: { value: '' } });
    expect(currentSearchParams().has('q')).toBe(false);

    fireEvent.change(typeSelect, { target: { value: 'All' } });
    expect(currentSearchParams().has('type')).toBe(false);

    fireEvent.change(categorySelect, { target: { value: 'All' } });
    expect(currentSearchParams().has('category')).toBe(false);

    fireEvent.change(sortSelect, { target: { value: 'A–Z' } });
    expect(currentSearchParams().has('sort')).toBe(false);
    expect(currentSearchParams().get('foo')).toBe('bar');
  });

  it('restores valid deep-linked filters and falls back safely for invalid params', () => {
    const { unmount } = renderRoutes(
      '/resources?q=angular&type=Library&category=UI%20components&sort=Newest&foo=bar',
    );

    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue(
      'angular',
    );
    expect(screen.getByLabelText('Type')).toHaveValue('Library');
    expect(screen.getByLabelText('Category')).toHaveValue('UI components');
    expect(screen.getByLabelText('Sort')).toHaveValue('Newest');
    expect(
      screen.getByRole('heading', { name: 'Angular Material' }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Iconify' }),
    ).not.toBeInTheDocument();

    unmount();

    renderRoutes(
      '/resources?q=&type=NotAType&category=NotACategory&sort=NotASort&foo=bar',
    );

    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('');
    expect(screen.getByLabelText('Type')).toHaveValue('All');
    expect(screen.getByLabelText('Category')).toHaveValue('All');
    expect(screen.getByLabelText('Sort')).toHaveValue('A–Z');
    expect(screen.getByRole('status')).toHaveTextContent(
      `${RESOURCES.length} resources`,
    );
    expect(currentSearchParams().get('foo')).toBe('bar');
  });

  it('clears filter params while keeping sort and unrelated params', () => {
    renderRoutes(
      '/resources?q=angular&type=Library&category=UI%20components&sort=Newest&foo=bar',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));

    expect(currentSearchParams().has('q')).toBe(false);
    expect(currentSearchParams().has('type')).toBe(false);
    expect(currentSearchParams().has('category')).toBe(false);
    expect(currentSearchParams().get('sort')).toBe('Newest');
    expect(currentSearchParams().get('foo')).toBe('bar');
    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveValue('');
    expect(screen.getByLabelText('Type')).toHaveValue('All');
    expect(screen.getByLabelText('Category')).toHaveValue('All');
    expect(screen.getByRole('searchbox', { name: 'Search' })).toHaveFocus();
  });
});
