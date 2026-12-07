import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../hooks/useTheme';

/**
 * Compact theme control — place beside LanguageSwitcher.
 * Moon = switch to dark (when light). Sun = switch to light (when dark).
 * Variants: desktop (nav pill), mobile (drawer), floating (header icon outside pill).
 */
export default function ThemeToggle({ variant = 'desktop' }) {
  const { t } = useTranslation();
  const { theme, toggleTheme, isDark } = useTheme();
  const isMobile = variant === 'mobile';
  const isFloating = variant === 'floating';

  const label = isDark ? t('theme.switchToLight') : t('theme.switchToDark');
  const modeName = isDark ? t('theme.dark') : t('theme.light');

  const className = isMobile
    ? 'theme-toggle inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-theme-border bg-surface px-3 text-sm font-medium text-heading transition-colors duration-fast hover:bg-off-white focus-visible:shadow-[var(--focus-ring)]'
    : isFloating
      ? 'theme-toggle inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-white shadow-nav transition-colors duration-fast hover:bg-primary focus-visible:shadow-[0_0_0_3px_rgba(0,73,253,0.45)]'
      : 'theme-toggle inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-fast hover:bg-white/10 focus-visible:shadow-[0_0_0_3px_rgba(2,197,253,0.45)]';

  return (
    <button
      type="button"
      className={className}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={isDark}
      data-theme-active={theme}
    >
      {isDark ? (
        <Sun className={isMobile ? 'h-4 w-4 text-primary' : 'h-[1.15rem] w-[1.15rem]'} strokeWidth={2.25} aria-hidden="true" />
      ) : (
        <Moon className={isMobile ? 'h-4 w-4 text-theme-icon' : 'h-[1.15rem] w-[1.15rem]'} strokeWidth={2.25} aria-hidden="true" />
      )}
      {isMobile ? <span>{modeName}</span> : <span className="sr-only">{label}</span>}
    </button>
  );
}
