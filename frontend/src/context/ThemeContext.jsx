import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_THEME,
  applyThemeToDocument,
  isValidTheme,
  persistTheme,
  resolveInitialTheme,
  THEMES,
} from '../utils/theme';
import { ThemeContext } from './theme-context';

function getBootTheme() {
  if (typeof document === 'undefined') return DEFAULT_THEME;
  const attr = document.documentElement.getAttribute('data-theme');
  if (isValidTheme(attr)) return attr;
  return resolveInitialTheme();
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getBootTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
    persistTheme(theme);
  }, [theme]);

  const setTheme = useCallback((next) => {
    if (!isValidTheme(next)) return;
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => (current === THEMES.dark ? THEMES.light : THEMES.dark));
  }, []);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      isDark: theme === THEMES.dark,
      isLight: theme === THEMES.light,
    }),
    [theme, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
