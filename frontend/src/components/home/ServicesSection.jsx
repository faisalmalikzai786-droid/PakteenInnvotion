import { useId } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SectionLabel from '../common/SectionLabel';
import SectionHeading from '../common/SectionHeading';
import ContentNotice from '../about/ContentNotice';
import HomeServiceCard from './HomeServiceCard';
import { getHomepageServices } from '../../data/services';
import { buildLocalizedPath } from '../../config/siteConfig';

export default function ServicesSection() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const headingId = useId();
  const services = getHomepageServices();

  return (
    <section
      id="services"
      className="services-section relative overflow-hidden bg-transparent py-14 sm:py-16 lg:py-24"
      aria-labelledby={headingId}
    >
      <div className="container-hero relative">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <SectionLabel>{t('home.services.label')}</SectionLabel>
          <SectionHeading id={headingId} className="mt-3 text-[clamp(1.7rem,2vw+1rem,2.6rem)]">
            {t('home.services.heading')}
          </SectionHeading>
          <p className="mt-3 text-base leading-relaxed text-body-text">{t('home.services.description')}</p>
        </div>
        <div className="mt-4 flex justify-center text-center">
          <ContentNotice messageKey="home.services.notice" />
        </div>

        <ul className="home-services-grid mt-8 list-none p-0">
          {services.map((service) => (
            <li key={service.id} className="min-w-0">
              <HomeServiceCard service={service} />
            </li>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <Link to={buildLocalizedPath(locale, 'services')} className="btn-gold">
            {t('home.services.viewAll')}
          </Link>
        </div>
      </div>
    </section>
  );
}
