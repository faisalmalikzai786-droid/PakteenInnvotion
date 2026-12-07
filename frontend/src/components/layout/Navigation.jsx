import { NavLink, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { NAV_ITEMS, buildLocalizedPath } from '../../config/siteConfig';

export default function Navigation({ onNavigate, className = '' }) {
  const { t } = useTranslation();
  const { locale } = useParams();

  return (
    <ul className={`flex items-center gap-0.5 xl:gap-1 ${className}`}>
      {NAV_ITEMS.map((item) => {
        const to = buildLocalizedPath(locale, item.path);
        return (
          <li key={item.id}>
            <NavLink
              to={to}
              end={item.path === ''}
              onClick={onNavigate}
              className={({ isActive }) =>
                [
                  'inline-flex min-h-9 items-center whitespace-nowrap rounded-pill px-2.5 py-1.5 text-nav font-medium transition-colors duration-fast xl:px-3',
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-white hover:bg-white/10',
                ].join(' ')
              }
            >
              {t(item.translationKey)}
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
}
