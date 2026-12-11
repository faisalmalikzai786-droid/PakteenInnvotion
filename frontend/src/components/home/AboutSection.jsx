import { useId } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SectionLabel from '../common/SectionLabel';
import SectionHeading from '../common/SectionHeading';
import CompanyStatistics from '../common/CompanyStatistics';
import CompanyBuildingFrame from '../common/CompanyBuildingFrame';
import { COMPANY_OVERVIEW } from '../../data/companyOverview';
import { buildLocalizedPath } from '../../config/siteConfig';
import { HOMEPAGE_MEDIA } from '../../config/homepageMedia';
import { useLocaleDirection } from '../../hooks/useLocaleDirection';

export default function AboutSection() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const dir = useLocaleDirection();
  const headingId = useId();
  const { image, statistics } = COMPANY_OVERVIEW;
  const usingPreview = HOMEPAGE_MEDIA.preview && Boolean(HOMEPAGE_MEDIA.aboutCompany);
  /* Approved photograph only — the preview office is illustrative and is not the company office */
  const buildingPhotoSrc = usingPreview ? HOMEPAGE_MEDIA.aboutCompany : image.approvedSrc || undefined;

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
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_18%,rgba(0,73,253,0.06)_0%,transparent_42%),radial-gradient(ellipse_at_88%_70%,color-mix(in_srgb,var(--theme-decoration)_90%,transparent)_0%,transparent_48%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -start-16 top-0 h-40 w-40 rounded-[45%_55%_60%_40%] bg-gradient-to-br from-primary/10 to-cyan/10 blur-[1px]"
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

            <p className="mt-2 max-w-xl text-base font-semibold leading-snug text-heading">
              {t('home.about.support')}
            </p>
            <p className="mt-2.5 max-w-xl text-[0.95rem] leading-[1.7] text-body-text">
              {t('home.about.intro')}
            </p>
            <p className="mt-2.5 max-w-xl text-[0.88rem] leading-[1.7] text-body-text sm:text-[0.95rem]">
              {t('home.about.description')}
            </p>
            <Link to={buildLocalizedPath(locale, 'about')} className="btn-gold mt-5">
              {t('home.about.cta')}
            </Link>

            <CompanyStatistics statistics={statistics} />
          </div>

          <div className="order-1 w-full max-w-xl lg:order-2 lg:max-w-none">
            <CompanyBuildingFrame
              src={buildingPhotoSrc}
              alt={usingPreview ? t('home.about.previewAlt') : t('home.about.imageAlt')}
              placeholderLabel={t('home.about.imagePlaceholder')}
            />
            {usingPreview ? (
              <p className="mt-2 text-center text-xs leading-relaxed text-body-text">
                {t('home.about.previewCaption')}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
