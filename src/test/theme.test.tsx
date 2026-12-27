import { act } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LanguageProvider } from '../i18n';
import { ThemeProvider } from '../theme/ThemeProvider';
import { ThemeSelector } from '../theme/ThemeSelector';
import {
  THEME_STORAGE_KEY,
  applyTheme,
  readStoredPreference,
  resolveTheme,
} from '../theme/theme';

function mockSystemTheme(initialDark: boolean) {
  let matches = initialDark;
  const listeners: Array<(event: MediaQueryListEvent) => void> = [];

  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query: string) =>
      ({
        get matches() {
          return matches;
        },
        media: query,
        onchange: null,
        addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
          listeners.push(listener);
        },
        removeEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
          const index = listeners.indexOf(listener);
          if (index >= 0) listeners.splice(index, 1);
        },
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => false,
      }) as MediaQueryList,
  );

  return {
    setDark(nextDark: boolean) {
      matches = nextDark;
      act(() => {
        for (const listener of listeners) {
          listener({ matches: nextDark } as MediaQueryListEvent);
        }
      });
    },
  };
}

function renderTheme(dark = true) {
  const media = mockSystemTheme(dark);
  render(
    <LanguageProvider>
      <ThemeProvider>
        <ThemeSelector />
      </ThemeProvider>
    </LanguageProvider>,
  );
  return media;
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

afterEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute('data-theme');
});

describe('theme resolution', () => {
  it('resolves explicit themes and system preference', () => {
    expect(resolveTheme('light', true)).toBe('light');
    expect(resolveTheme('dark', false)).toBe('dark');
    expect(resolveTheme('system', true)).toBe('dark');
    expect(resolveTheme('system', false)).toBe('light');
  });

  it('reads valid stored preferences and falls back to system', () => {
    expect(readStoredPreference({ getItem: () => 'light' })).toBe('light');
    expect(readStoredPreference({ getItem: () => 'dark' })).toBe('dark');
    expect(readStoredPreference({ getItem: () => 'system' })).toBe('system');
    expect(readStoredPreference({ getItem: () => 'sepia' })).toBe('system');
    expect(readStoredPreference({ getItem: () => null })).toBe('system');
    expect(readStoredPreference(null)).toBe('system');
    expect(
      readStoredPreference({
        getItem: () => {
          throw new Error('blocked');
        },
      }),
    ).toBe('system');
  });

  it('applies the resolved theme to the document element', () => {
    applyTheme('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    applyTheme('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});

describe('ThemeProvider and selector', () => {
  it('defaults to system and does not persist until the user chooses', () => {
    renderTheme(true);

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(screen.getByRole('button', { name: 'System' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });

  it('switches explicit states, updates data-theme and persists the choice', () => {
    renderTheme(true);

    fireEvent.click(screen.getByRole('button', { name: 'Light' }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Dark' }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    fireEvent.click(screen.getByRole('button', { name: 'System' }));
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('system');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('follows OS changes while preference is system', () => {
    const media = renderTheme(true);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    media.setDark(false);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    media.setDark(true);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('resumes a stored explicit choice over the OS preference', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    renderTheme(true);

    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });
});
