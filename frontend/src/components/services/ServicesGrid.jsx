import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHeading from '../common/SectionHeading';
import ContentNotice from '../about/ContentNotice';
import Reveal from '../about/Reveal';
import { getActiveServices } from '../../data/services';
import ServiceListingCard from './ServiceListingCard';

export default function ServicesGrid() {
  const { t } = useTranslation();
  const headingId = useId();
  const services = getActiveServices();

  return (
    <section className="about-band bg-surface" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionHeading id={headingId}>{t('servicesPage.gridHeading')}</SectionHeading>
          <ContentNotice messageKey="servicesPage.summaryNotice" />
          <ul className="services-listing-grid">
            {services.map((service) => (
              <li key={service.id} className="min-w-0">
                <ServiceListingCard service={service} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
