import { Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import ContactForm from '../common/ContactForm';
import { ASSETS } from '../../config/siteConfig';

/**
 * Contact form card + decorative support illustration (physical left in RTL ref).
 */
export default function ContactSection({ headingId }) {
  const { t } = useTranslation();

  return (
    <div className="relative flex items-end gap-2 sm:gap-3 lg:gap-4">
      <div className="pointer-events-none hidden w-[5.5rem] shrink-0 sm:block md:w-[6.5rem] lg:w-[7.25rem]">
        <img
          src={ASSETS.customerSupport}
          alt=""
          width={220}
          height={260}
          loading="lazy"
          decoding="async"
          className="h-auto w-full select-none"
          aria-hidden="true"
          draggable={false}
        />
      </div>

      <div className="contact-card relative min-w-0 flex-1 px-3.5 py-3.5 sm:px-4 sm:py-4">
        <div className="mb-3 flex items-start gap-2">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-white">
            <Mail className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h3
              id={headingId}
              className="text-[0.95rem] font-bold leading-snug text-heading sm:text-[1.05rem]"
            >
              {t('home.contact.heading')}
            </h3>
            <p className="mt-0.5 text-[0.7rem] leading-snug text-body-text sm:text-[0.75rem]">
              {t('home.contact.description')}
            </p>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
