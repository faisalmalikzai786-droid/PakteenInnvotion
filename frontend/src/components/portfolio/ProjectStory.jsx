import { useId } from 'react';
import { useTranslation } from 'react-i18next';

export default function ProjectStory({ headingKey, bodyKey }) {
  const { t } = useTranslation();
  const headingId = useId();
  if (!bodyKey) return null;

  return (
    <section className="about-band bg-background" aria-labelledby={headingId}>
      <div className="container-hero max-w-3xl">
        <h2 id={headingId} className="text-2xl font-bold text-heading">
          {t(headingKey)}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-body-text sm:text-base">{t(bodyKey)}</p>
      </div>
    </section>
  );
}
