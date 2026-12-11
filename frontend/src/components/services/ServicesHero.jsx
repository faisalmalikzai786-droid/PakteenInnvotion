import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Send } from 'lucide-react';
import SectionLabel from '../common/SectionLabel';
import ContentNotice from '../about/ContentNotice';
import { getServiceInquiryHref } from '../../data/services';
import ServiceBreadcrumb from './ServiceBreadcrumb';

export default function ServicesHero() {
  const { t } = useTranslation();
  const { locale } = useParams();

  return (
    <section className="relative overflow-hidden bg-background" aria-labelledby="services-page-title">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'var(--theme-hero-atmosphere)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_20%,rgba(0,73,253,0.08)_0%,transparent_46%),radial-gradient(ellipse_at_88%_80%,rgba(2,197,253,0.08)_0%,transparent_42%)]"
        aria-hidden="true"
      />
      <div className="container-hero relative flex flex-col justify-center py-8 sm:py-9 lg:py-10">
        <ServiceBreadcrumb />
        <SectionLabel className="mt-4 !px-3.5 !py-1 !text-[0.7rem] sm:!text-xs">
          {t('nav.services')}
        </SectionLabel>
        <h1
          id="services-page-title"
          className="mt-3 max-w-3xl text-[clamp(1.7rem,1.2vw+1.25rem,2.45rem)] font-bold leading-tight text-heading"
        >
          {t('servicesPage.heroHeadline')}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body-text sm:text-base">
          {t('servicesPage.heroIntro')}
        </p>
        <Link to={getServiceInquiryHref(locale, 'general')} className="btn-gold mt-5 min-h-11 w-fit">
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{t('nav.requestServices')}</span>
        </Link>
        <ContentNotice messageKey="servicesPage.proposedNotice" />
      </div>
    </section>
  );
}
