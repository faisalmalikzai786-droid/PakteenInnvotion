import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import SectionLabel from '../common/SectionLabel';
import SectionHeading from '../common/SectionHeading';
import CompanyStatistics from '../common/CompanyStatistics';
import CompanyBuildingFrame from '../common/CompanyBuildingFrame';
import { COMPANY_OVERVIEW } from '../../data/companyOverview';
import { useLocaleDirection } from '../../hooks/useLocaleDirection';

export default function AboutSection() {
  const { t } = useTranslation();
  const dir = useLocaleDirection();
  const headingId = useId();
  const { image, statistics } = COMPANY_OVERVIEW;
  /* Approved photograph only — do not pass rectangular placeholder artwork into the organic frame */
  const buildingPhotoSrc = image.approvedSrc || undefined;

  return (
    <section
      id="about"
      className="about-section relative overflow-hidden bg-surface py-7 sm:py-8 lg:py-10"
      aria-labelledby={headingId}
    >
      {/* Subtle section atmosphere — soft pale-blue + upper-left gold accent */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'var(--theme-section-gradient)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_18%,rgba(255,212,106,0.18)_0%,transparent_42%),radial-gradient(ellipse_at_88%_70%,color-mix(in_srgb,var(--theme-decoration)_90%,transparent)_0%,transparent_48%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -start-16 top-0 h-40 w-40 rounded-[45%_55%_60%_40%] bg-gradient-to-br from-gold-light/40 to-gold/20 blur-[1px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -end-24 bottom-0 h-48 w-56 rounded-[40%_60%_45%_55%] bg-decoration/80"
        aria-hidden="true"
      />

      <div className="container-hero relative">
        {/*
          Physical composition matches IMAGE 02 for all locales:
          text/statistics on the left, building photograph on the right.
          Locale direction applies inside the text column only.
          The photograph is never mirrored.
        */}
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-8 xl:gap-10" dir="ltr">
          <div className="order-2 text-start lg:order-1" dir={dir}>
            <SectionLabel className="!px-3.5 !py-1 !text-[0.7rem] sm:!text-xs">
              {t('home.about.label')}
            </SectionLabel>

            <SectionHeading
              id={headingId}
              className="mt-2.5 text-[clamp(1.35rem,1vw+0.95rem,1.85rem)] sm:mt-3"
            >
              {t('home.about.title')}
            </SectionHeading>

            <p className="mt-2.5 max-w-xl text-[0.88rem] leading-[1.7] text-body-text sm:mt-3 sm:text-[0.95rem]">
              {t('home.about.description')}
            </p>

            <CompanyStatistics statistics={statistics} />
          </div>

          <div className="order-1 w-full max-w-xl lg:order-2 lg:max-w-none">
            <CompanyBuildingFrame
              src={buildingPhotoSrc}
              alt={t('home.about.imageAlt')}
              placeholderLabel={t('home.about.imagePlaceholder')}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
