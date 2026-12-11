import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHeading from '../common/SectionHeading';
import Reveal from './Reveal';

/**
 * Renders only verified milestones. An empty list stays off the public page
 * so unapproved dates and achievements are never shown.
 */
export default function CompanyTimeline({ milestones = [] }) {
  const { t } = useTranslation();
  const headingId = useId();
  const verified = milestones.filter((item) => item.verified && item.year && item.titleKey);

  if (verified.length === 0) return null;

  return (
    <section className="about-band bg-surface" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionHeading id={headingId}>{t('aboutPage.journeyHeading')}</SectionHeading>
          <ol className="about-timeline">
            {verified.map((item) => (
              <li key={item.id} className="about-timeline-item">
                <time className="text-sm font-bold text-primary dark:text-cyan" dateTime={String(item.year)}>
                  {item.year}
                </time>
                <h3 className="mt-2 text-base font-bold text-heading">{t(item.titleKey)}</h3>
                {item.bodyKey ? (
                  <p className="mt-2 text-sm leading-relaxed text-body-text">{t(item.bodyKey)}</p>
                ) : null}
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.imageAltKey ? t(item.imageAltKey) : ''}
                    className="mt-3 h-28 w-full rounded-xl object-cover"
                    width="320"
                    height="112"
                    loading="lazy"
                    decoding="async"
                  />
                ) : null}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
