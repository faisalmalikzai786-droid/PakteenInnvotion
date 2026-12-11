import { useEffect } from 'react';
import { Outlet, useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { useDocumentLocale } from '../hooks/useDocumentLocale';
import { getPathWithoutLocale } from '../utils/locale';

export default function PublicLayout() {
  const { locale } = useParams();
  const { t } = useTranslation();
  const location = useLocation();
  useDocumentLocale(locale);

  const pathWithoutLocale = getPathWithoutLocale(location.pathname);
  const isHome = pathWithoutLocale === '';

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (location.hash) {
        const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) {
          target.scrollIntoView();
          return;
        }
      }
      window.scrollTo(0, 0);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  return (
    <div className={`flex min-h-screen flex-col ${isHome ? 'homepage-shell' : 'bg-background'}`}>
      <a href="#main-content" className="skip-link">
        {t('common.skipToContent')}
      </a>
      {/* Homepage embeds the overlay header inside the hero shell */}
      {!isHome ? <Header variant="solid" /> : null}
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
