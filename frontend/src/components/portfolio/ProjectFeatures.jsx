import { useId } from 'react';
import { useTranslation } from 'react-i18next';

export default function ProjectFeatures({ features = [] }) {
  const { t } = useTranslation();
  const headingId = useId();
  const visible = features.filter((feature) => feature.titleKey && feature.verified !== false);
  if (visible.length === 0) return null;

  return (
    <section className="about-band bg-surface" aria-labelledby={headingId}>
      <div className="container-hero">
        <h2 id={headingId} className="text-2xl font-bold text-heading">
          {t('portfolioPage.featuresHeading')}
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((feature) => (
            <li key={feature.id || feature.titleKey} className="about-card">
              <h3 className="text-base font-bold text-heading">{t(feature.titleKey)}</h3>
              {feature.bodyKey ? (
                <p className="mt-2 text-sm leading-relaxed text-body-text">{t(feature.bodyKey)}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
