import { localized, useI18n } from '../i18n';
import { PlaceholderPage } from './PlaceholderPage';

const NOT_FOUND_COPY = {
  title: localized('Page not found', 'Página no encontrada'),
  description: localized(
    "That route doesn't exist yet.",
    'Esa ruta todavía no existe.',
  ),
};

export function NotFoundPage() {
  const { t } = useI18n();

  return (
    <PlaceholderPage
      title={t(NOT_FOUND_COPY.title)}
      description={t(NOT_FOUND_COPY.description)}
    />
  );
}
