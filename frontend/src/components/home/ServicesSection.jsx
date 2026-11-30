import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import SectionLabel from '../common/SectionLabel';
import SectionHeading from '../common/SectionHeading';
import ServiceCard from '../common/ServiceCard';
import { getActiveServices } from '../../data/services';
import ServicesDecor from './ServicesDecor';

/**
 * H04 — Services showcase.
 * Desktop: seven compact cards in one row.
 * Physical LTR DOM order is Software → … → Support.
 * RTL locales reverse visual order via CSS grid + dir, matching the reference.
 */
export default function ServicesSection() {
  const { t } = useTranslation();
  const headingId = useId();
  const services = getActiveServices();

  return (
    <section
      id="services"
      className="services-section relative overflow-hidden bg-background pb-5 pt-1 sm:pb-7 sm:pt-2 lg:pb-8 lg:pt-3"
      style={{ backgroundImage: 'var(--theme-section-gradient-soft)' }}
      aria-labelledby={headingId}
    >
      <ServicesDecor />

      <div className="container-hero relative">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <SectionLabel
            tone="navy"
            className="!min-h-[1.9rem] !px-5 !py-1.5 !text-[0.72rem] shadow-[0_2px_8px_rgba(7,30,69,0.12)] sm:!min-h-[2rem] sm:!text-xs"
          >
            {t('home.services.label')}
          </SectionLabel>

          <SectionHeading
            id={headingId}
            className="mt-3 max-w-3xl text-balance text-[clamp(1.15rem,1vw+0.85rem,1.65rem)] sm:mt-3.5"
          >
            {t('home.services.heading')}
          </SectionHeading>
        </div>

        <ul className="services-grid mt-4 list-none p-0 sm:mt-5 lg:mt-5.5">
          {services.map((service) => (
            <li key={service.id} className="min-w-0">
              <ServiceCard service={service} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
