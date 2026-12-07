import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import CompanyStatistics from '../common/CompanyStatistics';
import SectionHeading from '../common/SectionHeading';

export default function AboutStatistics() {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="bg-background py-10 sm:py-12" aria-labelledby={headingId}>
      <div className="container-hero">
        <SectionHeading id={headingId} className="text-[clamp(1.25rem,1vw+1rem,1.75rem)]">
          {t('home.about.statisticsLabel')}
        </SectionHeading>
        <CompanyStatistics />
      </div>
    </section>
  );
}
