import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronRight } from 'lucide-react';
import { buildLocalizedPath } from '../../config/siteConfig';

export default function ContactBreadcrumb() {
  const { t } = useTranslation();
  const { locale } = useParams();

  return (
    <nav aria-label={t('contactPage.breadcrumbLabel')}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-body-text">
        <li>
          <Link
            to={buildLocalizedPath(locale)}
            className="rounded-sm font-medium text-heading underline-offset-4 hover:text-primary hover:underline focus-visible:shadow-[var(--focus-ring)]"
          >
            {t('nav.home')}
          </Link>
        </li>
        <li aria-hidden="true" className="inline-flex text-theme-icon">
          <ChevronRight className="h-3.5 w-3.5 rtl:rotate-180" />
        </li>
        <li>
          <span aria-current="page" className="font-semibold text-primary dark:text-cyan">
            {t('nav.contact')}
          </span>
        </li>
      </ol>
    </nav>
  );
}
