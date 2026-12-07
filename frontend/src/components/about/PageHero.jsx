import { useTranslation } from 'react-i18next';
import Breadcrumb from './Breadcrumb';

export default function PageHero() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-background" aria-labelledby="about-page-title">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'var(--theme-hero-atmosphere)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_20%,rgba(0,73,253,0.08)_0%,transparent_46%),radial-gradient(ellipse_at_88%_80%,rgba(2,197,253,0.08)_0%,transparent_42%)]"
        aria-hidden="true"
      />

      <div className="container-hero relative flex min-h-[15rem] flex-col justify-center py-8 sm:min-h-[16.5rem] lg:min-h-[18.5rem] lg:py-10">
        <Breadcrumb />
        <h1
          id="about-page-title"
          className="mt-4 max-w-3xl text-[clamp(1.85rem,1.4vw+1.4rem,2.6rem)] font-bold leading-tight text-heading"
        >
          {t('nav.about')}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body-text sm:text-base">
          {t('home.about.description')}
        </p>
      </div>
    </section>
  );
}
