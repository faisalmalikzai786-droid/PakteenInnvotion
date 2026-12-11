import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../../config/siteConfig';
import { HOMEPAGE_MEDIA } from '../../config/homepageMedia';
import ServiceIcon from '../common/ServiceIcon';

export default function HomeServiceCard({ service }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const title = t(service.homeTitleKey || service.titleKey);
  const href = buildLocalizedPath(locale, `services/${service.slug}`);
  const iconSrc = HOMEPAGE_MEDIA.preview ? HOMEPAGE_MEDIA.serviceIcons[service.id] : null;

  return (
    <Link
      to={href}
      className="home-service-card group flex h-full flex-col rounded-2xl p-4 text-start outline-none focus-visible:shadow-[var(--focus-ring)] sm:p-5"
      aria-label={t('home.services.viewService', { service: title })}
    >
      {iconSrc ? (
        <img
          src={iconSrc}
          alt=""
          width="96"
          height="84"
          loading="lazy"
          decoding="async"
          className="home-service-icon h-12 w-12 object-contain"
        />
      ) : (
        <span className="home-service-icon inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <ServiceIcon name={service.icon} className="!h-5 !w-5" />
        </span>
      )}
      <h3 className="mt-4 text-base font-bold leading-snug text-heading sm:text-lg">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-body-text">
        {t(service.homeSummaryKey || service.summaryKey)}
      </p>
    </Link>
  );
}
