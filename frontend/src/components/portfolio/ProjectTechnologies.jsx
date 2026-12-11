import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { TECHNOLOGIES } from '../../data/technologies';

export default function ProjectTechnologies({ technologyIds = [] }) {
  const { t } = useTranslation();
  const headingId = useId();
  const items = TECHNOLOGIES.filter((item) => technologyIds.includes(item.id) && item.active);
  if (items.length === 0) return null;

  return (
    <section className="about-band bg-background" aria-labelledby={headingId}>
      <div className="container-hero">
        <h2 id={headingId} className="text-2xl font-bold text-heading">
          {t('portfolioPage.technologiesHeading')}
        </h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {items.map((item) => (
            <li key={item.id} className="about-card flex items-center gap-3 !p-3">
              <img src={item.logo} alt="" width="28" height="28" className="h-7 w-7" />
              <span className="text-sm font-semibold text-heading">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
