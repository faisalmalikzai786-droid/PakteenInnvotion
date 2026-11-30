import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { applyDocumentLocale, persistLocale } from '../utils/locale';

/**
 * Keeps HTML lang/dir and persisted preference synchronized with the active locale.
 */
export function useDocumentLocale(locale) {
  const { i18n } = useTranslation();

  useEffect(() => {
    if (!locale) return;
    if (i18n.language !== locale) {
      void i18n.changeLanguage(locale);
    }
    applyDocumentLocale(locale);
    persistLocale(locale);
  }, [locale, i18n]);
}
