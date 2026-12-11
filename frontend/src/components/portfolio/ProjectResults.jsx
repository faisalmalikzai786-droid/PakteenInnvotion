import { useId } from 'react';
import { useTranslation } from 'react-i18next';

export default function ProjectResults({ results = [] }) {
  const { t } = useTranslation();
  const headingId = useId();
  const visible = results.filter((item) => item.verified && (item.titleKey || item.bodyKey));
  if (visible.length === 0) return null;

  return (
    <section className="about-band bg-background" aria-labelledby={headingId}>
      <div className="container-hero">
        <h2 id={headingId} className="text-2xl font-bold text-heading">
          {t('portfolioPage.resultsHeading')}
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {visible.map((item) => (
            <li key={item.id || item.titleKey} className="about-card">
              {item.titleKey ? (
                <h3 className="text-base font-bold text-heading">{t(item.titleKey)}</h3>
              ) : null}
              {item.bodyKey ? (
                <p className="mt-2 text-sm leading-relaxed text-body-text">{t(item.bodyKey)}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
