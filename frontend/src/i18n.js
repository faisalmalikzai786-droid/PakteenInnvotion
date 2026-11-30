import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { DEFAULT_LOCALE, LOCALE_CODES } from './config/siteConfig';
import en from './locales/en.json';
import faAF from './locales/fa-AF.json';
import ps from './locales/ps.json';

const resources = {
  en: { translation: en },
  'fa-AF': { translation: faAF },
  ps: { translation: ps },
};

void i18n.use(initReactI18next).init({
  resources,
  lng: DEFAULT_LOCALE,
  fallbackLng: false,
  supportedLngs: LOCALE_CODES,
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
  returnEmptyString: false,
  parseMissingKeyHandler: (key) => `[missing: ${key}]`,
  react: {
    useSuspense: false,
  },
});

export default i18n;
