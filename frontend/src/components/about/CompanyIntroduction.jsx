import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import SectionLabel from '../common/SectionLabel';
import SectionHeading from '../common/SectionHeading';
import CompanyBuildingFrame from '../common/CompanyBuildingFrame';
import { ABOUT_PAGE } from '../../data/aboutPage';
import { COMPANY_OVERVIEW } from '../../data/companyOverview';
import { useLocaleDirection } from '../../hooks/useLocaleDirection';
import Reveal from './Reveal';

export default function CompanyIntroduction() {
  const { t } = useTranslation();
  const dir = useLocaleDirection();
  const headingId = useId();
  const { introduction } = ABOUT_PAGE;
  const buildingPhotoSrc = COMPANY_OVERVIEW.image.approvedSrc || undefined;

  return (
    <section className="about-band relative overflow-hidden bg-surface" aria-labelledby={headingId}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'var(--theme-section-gradient)' }}
        aria-hidden="true"
      />
      <div className="container-hero relative">
        <Reveal>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10" dir="ltr">
          <div className="order-2 text-start lg:order-1" dir={dir}>
            <SectionLabel className="!px-3.5 !py-1 !text-[0.7rem] sm:!text-xs">
              {t(introduction.labelKey)}
            </SectionLabel>
            <SectionHeading id={headingId} className="mt-3">
              {t(introduction.titleKey)}
            </SectionHeading>
            <p className="mt-3 max-w-xl text-[0.95rem] leading-[1.75] text-body-text">
              {t(introduction.bodyKey)}
            </p>
          </div>
          <div className="order-1 w-full max-w-xl lg:order-2 lg:max-w-none">
            <CompanyBuildingFrame
              src={buildingPhotoSrc}
              alt={t(introduction.imageAltKey)}
              placeholderLabel={t(introduction.imagePlaceholderKey)}
            />
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
