import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getPublicContact } from '../../config/siteConfig';

export default function OfficeLocation() {
  const { t } = useTranslation();
  const contact = getPublicContact();
  const [loadMap, setLoadMap] = useState(false);

  if (!contact.addressKey && !contact.directionsUrl && !contact.mapUrl) return null;

  return (
    <section className="about-band bg-surface" aria-labelledby="office-location-title">
      <div className="container-hero grid items-start gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <h2 id="office-location-title" className="text-2xl font-bold text-heading">
            {t('contactPage.locationHeading')}
          </h2>
          {contact.addressKey ? (
            <p className="mt-3 text-sm leading-relaxed text-body-text">{t(contact.addressKey)}</p>
          ) : null}
          {contact.directionsUrl ? (
            <a
              href={contact.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-5 min-h-11 w-fit"
            >
              {t('contactPage.directions')}
            </a>
          ) : null}
        </div>
        {contact.mapUrl ? (
          <div className="overflow-hidden rounded-2xl border border-theme-border bg-background">
            {loadMap ? (
              <iframe
                title={t('contactPage.mapLabel')}
                src={contact.mapUrl}
                className="h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <button
                type="button"
                className="flex h-72 w-full items-center justify-center px-6 text-sm font-semibold text-primary outline-none focus-visible:shadow-[var(--focus-ring)] dark:text-cyan"
                onClick={() => setLoadMap(true)}
              >
                {t('contactPage.loadMap')}
              </button>
            )}
          </div>
        ) : null}
        {contact.officeImage ? (
          <img
            src={contact.officeImage}
            alt={t('contactPage.officeImageAlt')}
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-2xl border border-theme-border"
          />
        ) : null}
      </div>
    </section>
  );
}
