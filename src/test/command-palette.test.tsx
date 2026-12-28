import { useState, type ReactNode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CommandPalette } from '../components/CommandPalette';
import { LanguageProvider } from '../i18n';
import { ResourcesPage } from '../pages/ResourcesPage';
import { ThemeProvider } from '../theme/ThemeProvider';
import {
  buildSearchIndex,
  normalizeSearchText,
  searchIndex,
} from '../search/searchIndex';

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
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
});

function LocationProbe() {
  const location = useLocation();
  return <div data-testid="location">{location.pathname}</div>;
}

function PaletteHarness({ initialOpen = false }: { initialOpen?: boolean }) {
  const [open, setOpen] = useState(initialOpen);

  return (
    <MemoryRouter initialEntries={['/']}>
      <LanguageProvider>
        <button type="button" onClick={() => setOpen(true)}>
          open-search
        </button>
        <LocationProbe />
        <CommandPalette open={open} onClose={() => setOpen(false)} />
      </LanguageProvider>
    </MemoryRouter>
  );
}

function openPalette() {
  render(<PaletteHarness />);
  const trigger = screen.getByRole('button', { name: 'open-search' });
  trigger.focus();
  fireEvent.click(trigger);
  return {
    trigger,
    input: screen.getByRole('combobox'),
    dialog: screen.getByRole('dialog'),
  };
}

function renderResources(path = '/resources', extra?: ReactNode) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>
        <ThemeProvider>
          <Routes>
            <Route
              path="/resources"
              element={
                <>
                  <ResourcesPage />
                  {extra}
                </>
              }
            />
            <Route path="/about" element={<div>about page</div>} />
          </Routes>
        </ThemeProvider>
      </LanguageProvider>
    </MemoryRouter>,
  );
}

function dispatchKey(target: EventTarget, init: KeyboardEventInit) {
  const event = new KeyboardEvent('keydown', {
    bubbles: true,
    cancelable: true,
    ...init,
  });
  target.dispatchEvent(event);
  return event;
}

describe('search index', () => {
  it('normalizes accents, case and whitespace', () => {
    expect(normalizeSearchText('  Código   de   Policía ')).toBe(
      'codigo de policia',
    );
    expect(normalizeSearchText('ÍÑÜ')).toBe('inu');
  });

  it('returns the static pages group for an empty query', () => {
    const enGroups = searchIndex('   ', 'en');
    expect(enGroups).toHaveLength(1);
    expect(enGroups[0].id).toBe('pages');
    expect(enGroups[0].label).toBe('Jump to');
    expect(enGroups[0].results.map((result) => result.title)).toEqual([
      'Home',
      'Projects',
      'About',
      'Resources',
      'Contact',
      'Privacy',
    ]);
    expect(enGroups[0].results.every((result) => !result.external)).toBe(true);

    const esGroups = searchIndex('', 'es');
    expect(esGroups[0].label).toBe('Ir a');
    expect(esGroups[0].results[0].title).toBe('Inicio');
    expect(esGroups[0].results[3].title).toBe('Recursos');
  });

  it('matches accents insensitively against localized project data', () => {
    const groups = searchIndex('policia', 'es');
    const projects = groups.find((group) => group.id === 'projects');
    expect(projects?.results[0].title).toBe('Código de Policía Colombia');
    expect(projects?.results[0].href).toBe(
      '/projects/codigo-de-policia-colombia',
    );

    const englishProject = searchIndex('policia', 'en')
      .find((group) => group.id === 'projects')
      ?.results[0];
    const spanishProject = projects?.results[0];
    expect(englishProject?.subtitle).toContain('Offline reader');
    expect(spanishProject?.subtitle).toContain('Lector sin conexión');
  });

  it('returns bilingual results for English and Spanish queries', () => {
    const enPages = searchIndex('resources', 'en').find(
      (group) => group.id === 'pages',
    );
    expect(enPages?.label).toBe('Pages');
    expect(enPages?.results[0].title).toBe('Resources');

    const esPages = searchIndex('recursos', 'es').find(
      (group) => group.id === 'pages',
    );
    expect(esPages?.label).toBe('Páginas');
    expect(esPages?.results[0].title).toBe('Recursos');

    expect(searchIndex('recursos', 'en')).toEqual([]);
    expect(searchIndex('resources', 'es')).toEqual([]);
  });

  it('ranks projects and resources with name matches above descriptions', () => {
    const groups = searchIndex('angular', 'en');
    const groupIds = groups.map((group) => group.id);
    expect(groupIds).toContain('projects');
    expect(groupIds).toContain('resources');

    const resources = groups.find((group) => group.id === 'resources');
    expect(resources?.results[0].title).toBe('Angular Material');
    expect(resources?.results.every((result) => result.external)).toBe(true);
    expect(resources?.results.every((result) => result.href.startsWith('https://'))).toBe(
      true,
    );

    const projects = groups.find((group) => group.id === 'projects');
    expect(projects?.results.length).toBeGreaterThan(0);
    expect(
      projects?.results.every((result) =>
        result.href.startsWith('/projects/'),
      ),
    ).toBe(true);
  });

  it('caps large result sets and keeps catalog order on ties', () => {
    const groups = searchIndex('a', 'en');
    const total = groups.reduce((sum, group) => sum + group.results.length, 0);
    expect(total).toBeLessThanOrEqual(12);
    for (const group of groups) {
      expect(group.results.length).toBeLessThanOrEqual(5);
    }

    const index = buildSearchIndex('en');
    expect(index.filter((doc) => doc.group === 'pages')).toHaveLength(6);
    expect(index.filter((doc) => doc.group === 'projects')).toHaveLength(15);
  });

  it('returns no groups when nothing matches', () => {
    expect(searchIndex('zzzzqqq', 'en')).toEqual([]);
    expect(searchIndex('zzzzqqq', 'es')).toEqual([]);
  });
});

describe('CommandPalette', () => {
  it('opens as an accessible modal and focuses the combobox', () => {
    const { input, dialog } = openPalette();

    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('role', 'dialog');
    expect(input).toHaveFocus();
    expect(input).toHaveAttribute('placeholder', 'Search pages, projects and resources…');
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(input).toHaveAttribute('aria-autocomplete', 'list');
    expect(input).toHaveAttribute('aria-controls', 'command-palette-results');

    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(6);
    expect(options[0]).toHaveTextContent('Home');
    expect(options[0]).toHaveAttribute('aria-selected', 'true');
    expect(input).toHaveAttribute('aria-activedescendant', options[0].id);
    expect(screen.getByRole('status')).toHaveTextContent('6 results');
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('moves the active option with arrows and wraps around', () => {
    const { input } = openPalette();
    const options = screen.getAllByRole('option');
    expect(options).toHaveLength(6);

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(options[1]).toHaveAttribute('aria-selected', 'true');
    expect(input).toHaveAttribute('aria-activedescendant', options[1].id);

    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(options[0]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(input, { key: 'ArrowUp' });
    expect(options[5]).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(options[0]).toHaveAttribute('aria-selected', 'true');
  });

  it('navigates internally on Enter and closes', () => {
    const { input, trigger } = openPalette();

    fireEvent.change(input, { target: { value: 'contact' } });
    const option = screen.getByRole('option');
    expect(option).toHaveTextContent('Contact');
    expect(option).toHaveAttribute('aria-selected', 'true');

    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByTestId('location')).toHaveTextContent('/contact');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(trigger).toHaveFocus();
  });

  it('opens external resources in a new tab on Enter', () => {
    const openSpy = vi.spyOn(window, 'open').mockReturnValue(null);
    const { input } = openPalette();

    fireEvent.change(input, { target: { value: 'iconify icon sets' } });
    const option = screen.getByRole('option', { name: /^Iconify/ });
    expect(option).toHaveTextContent('Iconify');
    expect(option).toHaveTextContent('(opens in a new tab)');

    fireEvent.keyDown(input, { key: 'Enter' });
    expect(openSpy).toHaveBeenCalledWith(
      'https://icon-sets.iconify.design/',
      '_blank',
      'noopener,noreferrer',
    );
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('selects options with the mouse and hover updates active state', () => {
    const { input } = openPalette();

    fireEvent.change(input, { target: { value: 'about' } });
    const option = screen.getByRole('option');
    expect(option).toHaveTextContent('About');

    fireEvent.mouseEnter(option);
    expect(option).toHaveAttribute('aria-selected', 'true');
    fireEvent.mouseDown(option);
    fireEvent.click(option);

    expect(screen.getByTestId('location')).toHaveTextContent('/about');
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('closes on Escape, restores focus and unlocks body scroll', () => {
    document.body.style.overflow = 'auto';
    const { input, trigger } = openPalette();

    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(input, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(trigger).toHaveFocus();
    expect(document.body.style.overflow).toBe('auto');
  });

  it('closes when clicking the scrim', () => {
    openPalette();
    const scrim = document.querySelector('[data-command-palette-scrim]');
    expect(scrim).not.toBeNull();
    fireEvent.click(scrim!);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('shows a localized no-results state', () => {
    const { input } = openPalette();

    fireEvent.change(input, { target: { value: 'zzzzqqq' } });
    expect(screen.queryAllByRole('option')).toHaveLength(0);
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.getByText('No results for “zzzzqqq”'),
    ).toBeInTheDocument();
    expect(
      screen.getByText('Try a different word or check the spelling.'),
    ).toBeInTheDocument();
  });

  it('traps Tab focus inside the dialog', () => {
    const { input } = openPalette();
    const closeButton = screen.getByRole('button', { name: 'Close search' });

    expect(input).toHaveFocus();
    fireEvent.keyDown(input, { key: 'Tab' });
    expect(closeButton).toHaveFocus();

    fireEvent.keyDown(closeButton, { key: 'Tab' });
    expect(input).toHaveFocus();

    fireEvent.keyDown(input, { key: 'Tab', shiftKey: true });
    expect(closeButton).toHaveFocus();
  });

  it('localizes the dialog UI in Spanish', () => {
    window.localStorage.setItem('lang', 'es');
    const { input } = openPalette();

    expect(input).toHaveAttribute(
      'placeholder',
      'Buscar páginas, proyectos y recursos…',
    );
    expect(screen.getByText('Ir a')).toBeInTheDocument();
    expect(screen.getAllByRole('option')[0]).toHaveTextContent('Inicio');

    fireEvent.change(input, { target: { value: 'zzzzqqq' } });
    expect(screen.getByText('Sin resultados para “zzzzqqq”')).toBeInTheDocument();
  });
});

describe('Resources "/" shortcut', () => {
  it('focuses the resources search input and prevents the slash character', () => {
    renderResources();
    const searchInput = screen.getByRole('searchbox', { name: 'Search' });

    const event = dispatchKey(window, { key: '/' });
    expect(event.defaultPrevented).toBe(true);
    expect(searchInput).toHaveFocus();
  });

  it('ignores "/" when already typing or using modifiers', () => {
    renderResources();
    const searchInput = screen.getByRole('searchbox', { name: 'Search' });
    searchInput.focus();

    const insideInput = dispatchKey(searchInput, { key: '/' });
    expect(insideInput.defaultPrevented).toBe(false);
    expect(searchInput).toHaveFocus();

    searchInput.blur();
    for (const modifier of ['ctrlKey', 'metaKey', 'altKey'] as const) {
      const modified = dispatchKey(window, { key: '/', [modifier]: true });
      expect(modified.defaultPrevented).toBe(false);
    }
    expect(searchInput).not.toHaveFocus();
  });

  it('ignores "/" inside contenteditable elements', () => {
    renderResources(
      '/resources',
      <div data-testid="editable" contentEditable suppressContentEditableWarning>
        editable
      </div>,
    );
    const editable = screen.getByTestId('editable');
    const event = dispatchKey(editable, { key: '/' });
    expect(event.defaultPrevented).toBe(false);

    const searchInput = screen.getByRole('searchbox', { name: 'Search' });
    expect(searchInput).not.toHaveFocus();
  });

  it('does not fire while the command palette or menu dialog is open', () => {
    const { unmount } = renderResources(
      '/resources',
      <CommandPalette open={true} onClose={() => undefined} />,
    );
    const searchInput = screen.getByRole('searchbox', { name: 'Search' });

    const paletteEvent = dispatchKey(window, { key: '/' });
    expect(paletteEvent.defaultPrevented).toBe(false);
    expect(searchInput).not.toHaveFocus();
    unmount();

    render(
      <MemoryRouter initialEntries={['/resources']}>
        <LanguageProvider>
          <ThemeProvider>
            <div className="staggered-menu-wrapper" data-open="true" />
            <ResourcesPage />
          </ThemeProvider>
        </LanguageProvider>
      </MemoryRouter>,
    );
    const menuEvent = dispatchKey(window, { key: '/' });
    expect(menuEvent.defaultPrevented).toBe(false);
    expect(
      screen.getByRole('searchbox', { name: 'Search' }),
    ).not.toHaveFocus();
  });

  it('is not active on another route or after the page unmounts', () => {
    renderResources('/about');
    expect(screen.queryByRole('searchbox')).toBeNull();

    const event = dispatchKey(window, { key: '/' });
    expect(event.defaultPrevented).toBe(false);
  });
});
