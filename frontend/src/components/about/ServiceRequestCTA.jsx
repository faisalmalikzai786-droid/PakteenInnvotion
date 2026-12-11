import { useId } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Send } from 'lucide-react';
import { buildLocalizedPath } from '../../config/siteConfig';
import { getServiceInquiryHref } from '../../data/services';

export default function ServiceRequestCTA() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const headingId = useId();
  const contactHref = `${buildLocalizedPath(locale)}#contact-testimonials`;

  return (
    <section className="relative overflow-hidden bg-navy" aria-labelledby={headingId}>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(0,73,253,0.28)_0%,transparent_55%)]"
        aria-hidden="true"
      />
      <div className="container-hero relative px-4 py-12 text-center sm:py-14">
        <h2 id={headingId} className="text-[clamp(1.5rem,1.2vw+1.1rem,2.15rem)] font-bold text-white">
          {t('aboutPage.ctaHeadline')}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#D9DEE8] sm:text-base">
          {t('aboutPage.ctaBody')}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <Link to={getServiceInquiryHref(locale, 'general')} className="btn-gold min-h-11">
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{t('nav.requestServices')}</span>
          </Link>
          <Link
            to={contactHref}
            className="inline-flex min-h-11 items-center text-sm font-semibold text-white underline-offset-4 hover:text-cyan hover:underline focus-visible:shadow-[var(--focus-ring)]"
          >
            {t('nav.contact')}
          </Link>
        </div>
        <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-[#D9DEE8]/80">
          {t('aboutPage.proposedNotice')}
        </p>
      </div>
    </section>
  );
}
