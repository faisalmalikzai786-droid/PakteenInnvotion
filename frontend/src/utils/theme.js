export const THEME_STORAGE_KEY = 'pakteen-theme';
export const THEMES = Object.freeze({ light: 'light', dark: 'dark' });
export const DEFAULT_THEME = THEMES.light;

export function isValidTheme(value) {
  return value === THEMES.light || value === THEMES.dark;
}

export function readStoredTheme() {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isValidTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function persistTheme(theme) {
  if (!isValidTheme(theme)) return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* localStorage unavailable — theme still works for the session */
  }
}

export function applyThemeToDocument(theme) {
  const next = isValidTheme(theme) ? theme : DEFAULT_THEME;
  document.documentElement.setAttribute('data-theme', next);
  document.documentElement.style.colorScheme = next;
  return next;
}

export function resolveInitialTheme() {
  return readStoredTheme() ?? DEFAULT_THEME;
}
