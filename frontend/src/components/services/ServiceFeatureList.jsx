import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import SectionHeading from '../common/SectionHeading';
import Reveal from '../about/Reveal';

export default function ServiceFeatureList({ headingKey, items = [] }) {
  const { t } = useTranslation();
  const headingId = useId();
  const visible = items.filter((item) => item.verified && item.titleKey);
  if (visible.length === 0) return null;

  return (
    <section className="about-band bg-background" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionHeading id={headingId}>{t(headingKey)}</SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <li key={item.id}>
                <article className="about-card h-full">
                  <Check className="h-5 w-5 text-theme-icon" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-bold text-heading">{t(item.titleKey)}</h3>
                  {item.bodyKey ? (
                    <p className="mt-2 text-sm leading-relaxed text-body-text">{t(item.bodyKey)}</p>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
