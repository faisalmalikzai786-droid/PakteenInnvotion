/**
 * Central site configuration.
 * Values marked as development placeholders require client approval before launch.
 */

export const DEFAULT_LOCALE = 'fa-AF';

export const SUPPORTED_LOCALES = [
  {
    code: 'fa-AF',
    label: 'دری',
    nativeLabel: 'دری',
    englishLabel: 'Dari',
    dir: 'rtl',
  },
  {
    code: 'ps',
    label: 'پښتو',
    nativeLabel: 'پښتو',
    englishLabel: 'Pashto',
    dir: 'rtl',
  },
  {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    englishLabel: 'English',
    dir: 'ltr',
  },
];

export const LOCALE_CODES = SUPPORTED_LOCALES.map((locale) => locale.code);

export const LOCALE_STORAGE_KEY = 'pakteen-locale-preference';

export const COMPANY = {
  legalName: 'Pakteen Innovation Center',
  shortName: 'Pakteen',
  /* Official logos integrated (Phase 05.3); remaining copy still marked where unverified */
  displayNamePlaceholder: false,
};

/**
 * Official brand logos — JPEG sources have solid backgrounds (not transparent).
 * Prefer transparent PNG/SVG when the client supplies them.
 */
export const BRAND = {
  name: 'Pakteen Innovation Center',
  logos: {
    light: '/assets/logos/pakteen-logo-light.jpeg',
    dark: '/assets/logos/pakteen-logo-dark.jpeg',
  },
  /* Solid JPEG matte colors — match panel/footer surfaces to avoid visible boxes */
  logoMatte: {
    light: '#ffffff',
    dark: '#151a20',
  },
};

export const NAV_ITEMS = [
  { id: 'home', path: '', translationKey: 'nav.home' },
  { id: 'about', path: 'about', translationKey: 'nav.about' },
  { id: 'services', path: 'services', translationKey: 'nav.services' },
  { id: 'portfolio', path: 'projects', translationKey: 'nav.portfolio' },
  { id: 'articles', path: 'articles', translationKey: 'nav.articles' },
  { id: 'contact', path: 'contact', translationKey: 'nav.contact' },
];

export const ROUTES = {
  home: '',
  about: 'about',
  services: 'services',
  projects: 'projects',
  articles: 'articles',
  contact: 'contact',
  requestService: 'request-service',
  privacy: 'privacy',
};

export const ASSETS = {
  logo: BRAND.logos.light,
  logoLight: BRAND.logos.light,
  logoDark: BRAND.logos.dark,
  logoFooter: BRAND.logos.dark,
  logoAltKey: 'common.logoAlt',
  leadershipPortrait: '/assets/images/leadership-portrait-placeholder.svg',
  heroBackground: '/assets/images/hero-office-placeholder.svg',
  companyBuilding: '/assets/images/company-building-placeholder.svg',
  customerSupport: '/assets/images/customer-support-placeholder.svg',
};

/**
 * Public contact details — unverified until client approval.
 * Do not publish reference sample values as official business data.
 */
export const CONTACT = {
  phone: null,
  email: null,
  addressKey: 'footer.addressPlaceholder',
  contactVerified: false,
};

/**
 * Social profile URLs — omit interactive links until verified.
 */
export const SOCIAL_LINKS = [
  { id: 'linkedin', url: null },
  { id: 'youtube', url: null },
  { id: 'telegram', url: null },
  { id: 'instagram', url: null },
];

export function getLocaleConfig(code) {
  return SUPPORTED_LOCALES.find((locale) => locale.code === code) ?? SUPPORTED_LOCALES[0];
}

export function isSupportedLocale(code) {
  return LOCALE_CODES.includes(code);
}

export function buildLocalizedPath(locale, path = '') {
  const normalized = String(path).replace(/^\/+|\/+$/g, '');
  return normalized ? `/${locale}/${normalized}` : `/${locale}`;
}
