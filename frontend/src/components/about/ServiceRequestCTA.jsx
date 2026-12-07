import { useId } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Send } from 'lucide-react';
import { buildLocalizedPath } from '../../config/siteConfig';

export default function ServiceRequestCTA() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const headingId = useId();

  return (
    <section className="relative overflow-hidden bg-navy" aria-labelledby={headingId}>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(0,73,253,0.28)_0%,transparent_55%)]"
        aria-hidden="true"
      />
      <div className="container-hero relative px-4 py-12 text-center sm:py-14">
        <h2 id={headingId} className="text-[clamp(1.5rem,1.2vw+1.1rem,2.15rem)] font-bold text-white">
          {t('home.contact.heading')}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#D9DEE8] sm:text-base">
          {t('home.contact.description')}
        </p>
        <Link
          to={`${buildLocalizedPath(locale)}#contact-testimonials`}
          className="btn-gold mt-6 min-h-11"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{t('nav.requestServices')}</span>
        </Link>
      </div>
    </section>
  );
}
