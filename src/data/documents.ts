import { localized, type Language, type Localized } from '../i18n/types';

export const CV_PATHS: Record<Language, string> = {
  en: '/cv-brallan-hernandez.pdf',
  es: '/cv-brallan-hernandez-es.pdf',
};

export const DOWNLOAD_CV_LABEL: Localized<string> = localized(
  'Download CV',
  'Descargar CV',
);

/** Resolves the published CV PDF for the active language. */
export function getCvPath(language: Language): string {
  return CV_PATHS[language];
}
