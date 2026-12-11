import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Check } from 'lucide-react';
import SectionLabel from '../common/SectionLabel';
import ContentNotice from '../about/ContentNotice';
import { HOMEPAGE_MEDIA } from '../../config/homepageMedia';

const WEBSITE_ITEMS = ['corporate', 'promo', 'commerce', 'news', 'personal', 'dynamic'];
const SOFTWARE_ITEMS = ['accounting', 'erp', 'information', 'mobile', 'custom'];

function ProductList({ items, group }) {
  const { t } = useTranslation();

  return (
    <ul className="mt-5 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
          <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t(`home.build.items.${group}.${item}`)}</span>
        </li>
      ))}
    </ul>
  );
}

export default function WhatWeBuildSection() {
  const { t } = useTranslation();
  const headingId = useId();

  return (
    <section className="bg-transparent py-14 sm:py-16 lg:py-24" aria-labelledby={headingId}>
      <div className="container-hero">
        <div className="mx-auto max-w-3xl text-center">
          <SectionLabel>{t('home.build.label')}</SectionLabel>
          <h2 id={headingId} className="mt-3 text-[clamp(1.7rem,2vw+1rem,2.6rem)] font-bold text-heading">
            {t('home.build.heading')}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-body-text">{t('home.build.description')}</p>
        </div>
        <div className="mt-4 flex justify-center text-center">
          <ContentNotice messageKey="home.build.notice" />
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <article className="build-card build-card-light rounded-[28px] p-5 sm:p-7">
            <img
              src={HOMEPAGE_MEDIA.websiteSolutions}
              alt={t('home.media.websiteAlt')}
              width="493"
              height="117"
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl object-contain shadow-[0_16px_36px_rgba(21,26,33,0.12)]"
            />
            <h3 className="mt-5 text-xl font-bold text-heading">{t('home.build.websitesTitle')}</h3>
            <ProductList items={WEBSITE_ITEMS} group="websites" />
          </article>

          <article className="build-card build-card-navy rounded-[28px] p-5 text-white sm:p-7">
            <img
              src={HOMEPAGE_MEDIA.softwareSolutions}
              alt={t('home.media.softwareAlt')}
              width="491"
              height="117"
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl object-contain shadow-[0_16px_36px_rgba(0,0,0,0.28)]"
            />
            <h3 className="mt-5 text-xl font-bold">{t('home.build.softwareTitle')}</h3>
            <ProductList items={SOFTWARE_ITEMS} group="software" />
          </article>
        </div>
      </div>
    </section>
  );
}
