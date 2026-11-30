import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, Send } from 'lucide-react';
import { ROUTES, buildLocalizedPath } from '../../config/siteConfig';
import { useLocaleDirection } from '../../hooks/useLocaleDirection';
import BrandLogo from '../common/BrandLogo';
import ThemeToggle from '../common/ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import MobileMenu from './MobileMenu';
import Navigation from './Navigation';

/**
 * Overlay header integrated into the hero composition (IMAGE 02).
 * Physical LTR chrome order for RTL locales:
 * Logo | Contact…Home (via RTL nav) | Language | Request CTA (far right)
 */
export default function Header({ variant = 'overlay' }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const dir = useLocaleDirection();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isOverlay = variant === 'overlay';

  return (
    <header
      className={
        isOverlay
          ? 'pointer-events-none absolute inset-x-0 top-0 z-header pt-3 sm:pt-4 lg:pt-5'
          : 'relative z-header bg-background pt-4 sm:pt-5'
      }
    >
      <div className="container-hero pointer-events-auto">
        <div className="flex items-center gap-2 lg:gap-3" dir="ltr">
          <Link
            to={buildLocalizedPath(locale)}
            className="logo-panel relative z-10 inline-flex shrink-0 items-center justify-center px-3 py-2 sm:px-3.5 sm:py-2.5 lg:px-4 lg:py-3"
            aria-label={t('common.logoAlt')}
          >
            <BrandLogo variant="header" />
          </Link>

          {/*
            Nav pill uses LTR physical order so CTA stays far-right.
            Navigation list itself uses locale direction for correct label order.
          */}
          <div className="nav-pill ms-auto hidden min-h-[3.15rem] max-w-[72%] flex-1 items-center gap-1 px-1.5 py-1 lg:flex xl:max-w-[74%] xl:gap-2 xl:px-2">
            <nav className="min-w-0 flex-1 overflow-x-auto no-scrollbar" aria-label={t('common.openMenu')} dir={dir}>
              <Navigation />
            </nav>

            <div className="flex shrink-0 items-center gap-1 pe-0.5" dir="ltr">
              <ThemeToggle />
              <LanguageSwitcher />
              <Link
                to={buildLocalizedPath(locale, ROUTES.requestService)}
                className="btn-gold !gap-1.5 !px-3.5 !py-2 text-xs font-bold xl:!px-4 xl:text-[0.8rem]"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('nav.requestServices')}</span>
              </Link>
            </div>
          </div>

          <div className="ms-auto flex items-center gap-1.5 sm:gap-2 lg:hidden" dir={dir}>
            <ThemeToggle variant="floating" />
            <Link
              to={buildLocalizedPath(locale, ROUTES.requestService)}
              className="btn-gold hidden !px-3 !py-2 text-xs sm:inline-flex"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('nav.requestServices')}</span>
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-nav"
              aria-label={t('common.openMenu')}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
