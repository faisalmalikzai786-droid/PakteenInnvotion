import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Send } from 'lucide-react';
import ServiceIcon from '../common/ServiceIcon';
import { getServiceInquiryHref } from '../../data/services';
import ServiceBreadcrumb from './ServiceBreadcrumb';

export default function ServiceDetailHero({ service }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const title = t(service.titleKey);

  return (
    <section className="relative overflow-hidden bg-background" aria-labelledby="service-detail-title">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'var(--theme-hero-atmosphere)' }}
        aria-hidden="true"
      />
      <div className="container-hero relative py-8 sm:py-10 lg:py-12">
        <ServiceBreadcrumb currentLabel={title} />
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.7fr)]">
          <div>
            <h1
              id="service-detail-title"
              className="max-w-3xl text-[clamp(1.7rem,1.2vw+1.25rem,2.45rem)] font-bold leading-tight text-heading"
            >
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body-text sm:text-base">
              {t(service.summaryKey)}
            </p>
            <Link
              to={getServiceInquiryHref(locale, service.id)}
              className="btn-gold mt-5 min-h-11 w-fit"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{t('servicesPage.requestThis')}</span>
            </Link>
          </div>
          <div className="about-card flex min-h-48 flex-col items-center justify-center text-center">
            {service.heroImage ? (
              <img
                src={service.heroImage}
                alt={t(service.heroImageAltKey || 'servicesPage.visualPending')}
                className="h-40 w-full rounded-xl object-cover"
                width="480"
                height="160"
              />
            ) : (
              <>
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--theme-label-bg)]">
                  <ServiceIcon name={service.icon} className="!h-8 !w-8" />
                </span>
                <p className="mt-3 text-sm text-muted">{t('servicesPage.visualPending')}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
