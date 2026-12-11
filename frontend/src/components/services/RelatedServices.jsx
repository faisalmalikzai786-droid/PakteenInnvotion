import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHeading from '../common/SectionHeading';
import Reveal from '../about/Reveal';
import { getRelatedServices } from '../../data/services';
import ServiceListingCard from './ServiceListingCard';

export default function RelatedServices({ service }) {
  const { t } = useTranslation();
  const headingId = useId();
  const related = getRelatedServices(service, 3);
  if (related.length === 0) return null;

  return (
    <section className="about-band bg-background" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionHeading id={headingId}>{t('servicesPage.relatedHeading')}</SectionHeading>
          <ul className="services-listing-grid mt-5">
            {related.map((item) => (
              <li key={item.id}>
                <ServiceListingCard service={item} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
