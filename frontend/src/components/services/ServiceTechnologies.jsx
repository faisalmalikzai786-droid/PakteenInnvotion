import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHeading from '../common/SectionHeading';
import TechnologyLogo from '../common/TechnologyLogo';
import { getActiveTechnologies } from '../../data/technologies';

export default function ServiceTechnologies({ technologyIds = [] }) {
  const { t } = useTranslation();
  const headingId = useId();
  const verified = getActiveTechnologies().filter(
    (item) => item.verified && technologyIds.includes(item.id),
  );
  if (verified.length === 0) return null;

  return (
    <section className="about-band bg-background" aria-labelledby={headingId}>
      <div className="container-hero">
        <SectionHeading id={headingId}>{t('servicesPage.technologiesHeading')}</SectionHeading>
        <ul className="mt-5 flex flex-wrap gap-4">
          {verified.map((item, index) => (
            <li key={item.id}>
              <TechnologyLogo technology={item} floatIndex={index} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
