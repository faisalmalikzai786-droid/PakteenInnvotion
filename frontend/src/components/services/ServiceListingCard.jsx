import { ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../../config/siteConfig';
import ServiceIcon from '../common/ServiceIcon';

export default function ServiceListingCard({ service }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const title = t(service.titleKey);
  const href = buildLocalizedPath(locale, `services/${service.slug}`);

  return (
    <article className="services-listing-card h-full">
      <Link
        to={href}
        className="flex h-full flex-col rounded-2xl p-5 text-start outline-none focus-visible:shadow-[var(--focus-ring)]"
        aria-label={t('home.services.viewService', { service: title })}
      >
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--theme-label-bg)]">
          <ServiceIcon name={service.icon} className="!h-5 !w-5" />
        </span>
        <h3 className="mt-4 text-lg font-bold leading-snug text-heading">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-body-text">{t(service.summaryKey)}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary dark:text-cyan">
          {t('servicesPage.learnMore')}
          <ChevronRight className="services-listing-arrow h-4 w-4" aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}
