import { useId } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../../config/siteConfig';
import { getServiceInquiryHref } from '../../data/services';
import { HOMEPAGE_MEDIA } from '../../config/homepageMedia';

export default function HomepageCTA() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const headingId = useId();

  return (
    <section className="homepage-cta relative overflow-hidden" aria-labelledby={headingId}>
      {HOMEPAGE_MEDIA.preview ? (
        <img
          src={HOMEPAGE_MEDIA.ctaBackground}
          alt=""
          width="1005"
          height="95"
          loading="lazy"
          decoding="async"
          className="homepage-cta-image pointer-events-none absolute inset-0 h-full w-full"
        />
      ) : null}
      <div className="homepage-cta-shade pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-hero relative py-16 text-center sm:py-20">
        <h2 id={headingId} className="mx-auto max-w-3xl text-[clamp(1.8rem,2.4vw+1rem,2.8rem)] font-bold text-white">
          {t('home.cta.heading')}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">{t('home.cta.description')}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to={getServiceInquiryHref(locale, 'general')} className="btn-gold">
            {t('home.cta.primary')}
          </Link>
          <Link
            to={buildLocalizedPath(locale, 'contact')}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/40 px-5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
          >
            {t('home.cta.secondary')}
          </Link>
        </div>
      </div>
    </section>
  );
}
