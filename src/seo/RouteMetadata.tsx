import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useI18n } from '../i18n';
import { applyPageMetadata, resolvePageMetadata } from './siteMeta';

/** Keeps document metadata in sync with the current route and language. */
export function RouteMetadata() {
  const { pathname } = useLocation();
  const { language } = useI18n();

  useEffect(() => {
    const metadata = resolvePageMetadata(pathname, language);
    return applyPageMetadata(metadata);
  }, [pathname, language]);

  return null;
}
