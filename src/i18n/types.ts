export type Language = 'en' | 'es';

/**
 * A value available in every supported language.
 * Use `localized('English', 'Español')` to declare new content and
 * `createTranslator(language)` / `useI18n().t` to resolve it.
 */
export interface Localized<T = string> {
  en: T;
  es: T;
}

export const LANGUAGES: readonly Language[] = ['en', 'es'];
export const DEFAULT_LANGUAGE: Language = 'en';
export const LANGUAGE_STORAGE_KEY = 'lang';
export const LANGUAGE_LABELS: Record<Language, string> = {
  en: 'EN',
  es: 'ES',
};
export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  es: 'Español',
};

export function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'es';
}

/** Helper for declaring localized data without repeating the object shape. */
export function localized<T>(en: T, es: T): Localized<T> {
  return { en, es };
}

/** Resolve a localized value for non-React modules. */
export function translate<T>(value: Localized<T>, language: Language): T {
  return value[language];
}

/** Create a `t(value)` translator bound to a language for non-React modules. */
export function createTranslator(language: Language) {
  return <T,>(value: Localized<T>): T => value[language];
}
