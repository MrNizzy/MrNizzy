export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

/** Mirrors the Angular kill switch. Keep in sync with the pre-paint script in index.html. */
export const LIGHT_THEME_ENABLED = true;
export const THEME_STORAGE_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

export const SYSTEM_THEME_DARK_QUERY = DARK_QUERY;

export const THEME_PALETTES: Record<
  ResolvedTheme,
  {
    canvas: string;
    fg: string;
    accent: string;
    accentFill: string;
    iris: string;
    metaColor: string;
  }
> = {
  dark: {
    canvas: '#0a0a0f',
    fg: '#f4f4f5',
    accent: '#f472b6',
    accentFill: '#db2777',
    iris: '#7c3aed',
    metaColor: '#0a0a0f',
  },
  light: {
    canvas: '#f7f7f8',
    fg: '#18181b',
    accent: '#be185d',
    accentFill: '#db2777',
    iris: '#6d28d9',
    metaColor: '#f7f7f8',
  },
};

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark';
}

export function readStoredPreference(
  storage: Pick<Storage, 'getItem'> | null | undefined = safeLocalStorage(),
): ThemePreference {
  if (!storage) return 'system';
  try {
    const stored = storage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(stored) ? stored : 'system';
  } catch {
    return 'system';
  }
}

export function resolveTheme(
  preference: ThemePreference,
  systemPrefersDark: boolean,
): ResolvedTheme {
  if (!LIGHT_THEME_ENABLED) return 'dark';
  if (preference === 'system') return systemPrefersDark ? 'dark' : 'light';
  return preference;
}

export function getSystemPrefersDark(target: Window | null | undefined = safeWindow()): boolean {
  try {
    return target?.matchMedia?.(DARK_QUERY).matches ?? true;
  } catch {
    return true;
  }
}

export function applyTheme(
  resolved: ResolvedTheme,
  doc: Document | null | undefined = safeDocument(),
): void {
  doc?.documentElement?.setAttribute('data-theme', resolved);
}

function safeLocalStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage;
  } catch {
    return null;
  }
}

function safeWindow(): Window | null {
  return typeof window === 'undefined' ? null : window;
}

function safeDocument(): Document | null {
  return typeof document === 'undefined' ? null : document;
}
