import { useEffect } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Send, X } from 'lucide-react';
import { NAV_ITEMS, ROUTES, buildLocalizedPath } from '../../config/siteConfig';
import BrandLogo from '../common/BrandLogo';
import ThemeToggle from '../common/ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';

export default function MobileMenu({ open, onClose }) {
  const { t } = useTranslation();
  const { locale } = useParams();

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKey(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="pointer-events-auto fixed inset-0 z-mobile lg:hidden" role="dialog" aria-modal="true" aria-label={t('common.openMenu')}>
      <button
        type="button"
        className="absolute inset-0 bg-navy/45"
        aria-label={t('common.closeMenu')}
        onClick={onClose}
      />

      <div className="absolute inset-y-0 end-0 flex w-[min(100%,22rem)] flex-col bg-surface shadow-soft">
        <div className="flex items-center justify-between gap-3 border-b border-theme-border px-4 py-4">
          <Link
            to={buildLocalizedPath(locale)}
            onClick={onClose}
            className="logo-panel inline-flex items-center justify-center px-2.5 py-1.5"
            aria-label={t('common.logoAlt')}
          >
            <BrandLogo variant="mobile" />
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-off-white text-heading"
            aria-label={t('common.closeMenu')}
            onClick={onClose}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-5" aria-label={t('common.openMenu')}>
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={buildLocalizedPath(locale, item.path)}
                  end={item.path === ''}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      'flex min-h-11 items-center rounded-xl px-3 py-2 text-base font-medium transition-colors duration-fast',
                      isActive ? 'bg-primary text-white' : 'text-heading hover:bg-decoration',
                    ].join(' ')
                  }
                >
                  {t(item.translationKey)}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-4">
            <ThemeToggle variant="mobile" />
            <LanguageSwitcher variant="mobile" />
            <Link
              to={buildLocalizedPath(locale, ROUTES.requestService)}
              onClick={onClose}
              className="btn-gold w-full"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {t('nav.requestServices')}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  );
}
