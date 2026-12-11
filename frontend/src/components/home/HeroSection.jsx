import { useCallback, useEffect, useId, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import Header from '../layout/Header';
import heroSlides from '../../data/heroSlides';
import { buildLocalizedPath } from '../../config/siteConfig';
import { HOMEPAGE_MEDIA } from '../../config/homepageMedia';
import { getServiceInquiryHref } from '../../data/services';
import { useLocaleDirection } from '../../hooks/useLocaleDirection';

function HeroBackground({ src }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Temporary CSS office atmosphere — approved photograph still required */}
      <div
        className="absolute inset-0"
        style={{ backgroundImage: 'var(--gradient-hero-atmosphere)' }}
      />
      <img src={src} alt="" className="h-full w-full scale-105 object-cover opacity-25 blur-[1.5px] dark:opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/35 to-transparent dark:from-[#151A21]/88 dark:via-[#151A21]/45" />
      <div className="absolute inset-0 bg-gradient-to-l from-[#F3F6FC]/80 via-white/20 to-transparent dark:from-[#1c2840]/35 dark:via-transparent" />
      <div className="absolute inset-y-0 right-0 w-[48%] bg-gradient-to-l from-white/50 to-transparent dark:from-[#0049FD]/10 dark:to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_35%,rgba(255,255,255,0.72)_0%,transparent_58%)] dark:bg-[radial-gradient(ellipse_at_72%_35%,rgba(0,73,253,0.12)_0%,transparent_58%)]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/40 to-transparent dark:from-[#151A21]/55" />
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{ backgroundImage: 'linear-gradient(to top, var(--theme-hero-fade-bottom), transparent)' }}
      />
    </div>
  );
}

function HeroSlide({ slide, active, locale }) {
  const { t } = useTranslation();
  const content = slide.contentKey;

  return (
    <div
      className={`transition-opacity duration-slow ${
        active ? 'relative opacity-100' : 'pointer-events-none absolute inset-0 opacity-0'
      }`}
      aria-hidden={!active}
    >
      <HeroBackground src={slide.backgroundSrc} />

      <div className="relative container-hero grid items-start gap-8 pb-8 pt-24 sm:pb-10 sm:pt-28 md:grid-cols-[minmax(0,0.45fr)_minmax(0,0.55fr)] md:items-stretch md:gap-12 md:pt-32 lg:gap-16 lg:pb-12 lg:pt-36">
        <div className="z-10 flex flex-col items-start text-start">
          <h1 className="hero-headline font-bold text-heading">
            {t(`${content}.headlineLine1`)}
          </h1>
          <p className="mt-4 max-w-xl text-[clamp(1.15rem,0.5vw+1rem,1.5rem)] font-semibold leading-snug text-heading">
            {t(`${content}.headlineLine2Highlight`)}
          </p>
          <p className="mt-5 max-w-md text-hero-body font-medium text-body-text">
            {t(`${content}.descriptionLine1`)}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to={getServiceInquiryHref(locale, 'general')} className="btn-hero-cta" dir="ltr">
              <span>{t(`${content}.ctaLabel`)}</span>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
            <Link to={buildLocalizedPath(locale, 'projects')} className="btn-hero-secondary">
              {t(`${content}.secondaryCta`)}
            </Link>
          </div>
        </div>

        <div className="hero-executive-frame relative w-full min-w-0">
          <img
            src={HOMEPAGE_MEDIA.heroExecutive}
            alt={t('home.media.executiveAlt')}
            width="1024"
            height="575"
            fetchPriority="high"
            decoding="async"
            className="hero-executive-image"
          />
        </div>
      </div>
    </div>
  );
}

export default function HeroSection({ slides = heroSlides, autoplay = false }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const dir = useLocaleDirection();
  const labelId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const count = slides.length;
  const showPagination = count > 1;

  const goTo = useCallback(
    (index) => {
      setActiveIndex(((index % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (!autoplay || count < 2) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % count);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [autoplay, count]);

  useEffect(() => {
    if (!showPagination) return undefined;

    function handleKey(event) {
      if (event.key === 'ArrowRight') {
        goTo(activeIndex + (dir === 'rtl' ? -1 : 1));
      }
      if (event.key === 'ArrowLeft') {
        goTo(activeIndex + (dir === 'rtl' ? 1 : -1));
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, dir, goTo, showPagination]);

  return (
    <section
      className="relative"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
    >
      <h2 id={labelId} className="sr-only">
        {t('hero.slideLabel')}
      </h2>

      {/* Unified header + hero composition matching IMAGE 02 */}
      <div className="relative mx-auto w-[min(96%,1600px)] overflow-hidden rounded-b-[2rem] sm:rounded-b-[2.75rem] lg:rounded-b-[3.25rem]">
        <Header variant="overlay" />

        <div className="relative">
          {slides.map((slide, index) => (
            <HeroSlide
              key={slide.id}
              slide={slide}
              active={index === activeIndex}
              locale={locale}
            />
          ))}
        </div>

        {/* Soft rounded transition into page background */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-background/80 to-transparent sm:h-10" />

        {showPagination ? (
          <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center sm:bottom-6">
            <div
              className="flex items-center gap-2 rounded-pill bg-white/55 px-3 py-1.5 backdrop-blur-sm"
              role="tablist"
              aria-label={t('hero.paginationLabel')}
            >
              {slides.map((slide, index) => {
                const selected = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={t('hero.goToSlide', { number: index + 1 })}
                    className={`h-2.5 rounded-full transition-all duration-base ${
                      selected ? 'w-6 bg-primary' : 'w-2.5 bg-navy/25 hover:bg-navy/40 dark:bg-white/70 dark:hover:bg-white'
                    }`}
                    onClick={() => goTo(index)}
                  />
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
