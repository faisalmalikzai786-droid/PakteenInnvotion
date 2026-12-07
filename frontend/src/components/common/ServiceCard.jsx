import { ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../../config/siteConfig';
import ServiceIcon from './ServiceIcon';

/**
 * Compact service card: icon → title → gold arrow.
 * Entire card is one accessible link to /{locale}/services/{slug}.
 */
export default function ServiceCard({ service }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const title = t(service.titleKey);
  const href = buildLocalizedPath(locale, `services/${service.slug}`);

  return (
    <Link
      to={href}
      className="service-card group flex h-full min-h-[6rem] flex-col items-center justify-between rounded-[12px] px-1.5 py-2 text-center outline-none transition-[transform,box-shadow,border-color] duration-[200ms] ease-out focus-visible:shadow-[var(--focus-ring)] motion-safe:hover:-translate-y-0.5 motion-safe:hover:border-primary/20 motion-safe:hover:shadow-[0_4px_10px_rgba(21,26,33,0.08),0_8px_16px_rgba(21,26,33,0.04)] sm:min-h-[6.1rem] sm:px-2 sm:py-2 lg:min-h-[6.2rem]"
      aria-label={t('home.services.viewService', { service: title })}
    >
      <ServiceIcon name={service.icon} />

      <span className="mt-1 flex min-h-[2rem] items-center justify-center px-0.5 text-[0.68rem] font-semibold leading-snug text-heading sm:min-h-[2.1rem] sm:text-[0.7rem] lg:text-[0.72rem]">
        {title}
      </span>

      <span
        className="service-card-arrow mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-white transition-transform duration-[200ms] ease-out motion-safe:group-hover:translate-x-0.5"
        aria-hidden="true"
      >
        <ChevronRight className="h-2.5 w-2.5" strokeWidth={2.75} />
      </span>
    </Link>
  );
}
