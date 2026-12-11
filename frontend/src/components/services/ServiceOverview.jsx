import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import SectionHeading from '../common/SectionHeading';
import ContentNotice from '../about/ContentNotice';
import Reveal from '../about/Reveal';

export default function ServiceOverview() {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="about-band bg-surface" aria-labelledby={headingId}>
      <div className="container-hero">
        <Reveal>
          <SectionHeading id={headingId}>{t('servicesPage.overviewHeading')}</SectionHeading>
          <ContentNotice messageKey="servicesPage.overviewNotice" />
          <p className="max-w-3xl text-sm leading-relaxed text-body-text sm:text-base">
            {t('servicesPage.overviewPending')}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
