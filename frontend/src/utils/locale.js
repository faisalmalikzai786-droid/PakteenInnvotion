import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  buildLocalizedPath,
  getLocaleConfig,
  isSupportedLocale,
} from '../config/siteConfig';

export function readStoredLocale() {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return isSupportedLocale(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function persistLocale(locale) {
  try {
    if (isSupportedLocale(locale)) {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }
  } catch {
    /* storage may be unavailable */
  }
}

export function resolveInitialLocale() {
  return readStoredLocale() ?? DEFAULT_LOCALE;
}

export function applyDocumentLocale(locale) {
  const config = getLocaleConfig(locale);
  document.documentElement.lang = config.code;
  document.documentElement.dir = config.dir;
}

export function swapLocaleInPath(pathname, nextLocale) {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) {
    return buildLocalizedPath(nextLocale);
  }

  if (isSupportedLocale(segments[0])) {
    const rest = segments.slice(1).join('/');
    return buildLocalizedPath(nextLocale, rest);
  }

  return buildLocalizedPath(nextLocale, segments.join('/'));
}

export function getPathWithoutLocale(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && isSupportedLocale(segments[0])) {
    return segments.slice(1).join('/');
  }
  return segments.join('/');
}
