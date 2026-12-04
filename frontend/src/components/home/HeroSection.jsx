import { useCallback, useEffect, useId, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, User } from 'lucide-react';
import Header from '../layout/Header';
import heroSlides from '../../data/heroSlides';
import { buildLocalizedPath } from '../../config/siteConfig';
import { useLocaleDirection } from '../../hooks/useLocaleDirection';

function LeadershipCaption({ name, title, iconAlt }) {
  return (
    <div
      className="absolute bottom-3 left-3 z-20 flex max-w-[90%] items-center gap-2.5 rounded-2xl px-3 py-2 shadow-leadership sm:bottom-5 sm:left-5 sm:px-3.5 sm:py-2.5"
      style={{ backgroundImage: 'var(--gradient-leadership)' }}
      dir="ltr"
    >
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10">
        <User className="h-4 w-4 text-gold" aria-hidden="true" />
        <span className="sr-only">{iconAlt}</span>
      </span>
      <div className="min-w-0 text-start">
        <p className="truncate text-xs font-semibold text-white sm:text-sm">{name}</p>
        <p className="truncate text-[0.7rem] font-medium text-gold sm:text-xs">{title}</p>
      </div>
    </div>
  );
}

function HeroSlogan({ line1, line2, line3, dir }) {
  const positionClass =
    dir === 'rtl'
      ? 'left-[38%] xl:left-[40%]'
      : 'right-[38%] xl:right-[40%]';

  return (
    <p
      className={`hero-slogan pointer-events-none absolute top-[18%] z-[5] hidden select-none text-[1.55rem] leading-none lg:block xl:top-[16%] xl:text-[1.85rem] ${positionClass}`}
      aria-hidden="true"
    >
      <span className="block">{line1}</span>
      <span className="block ps-3">{line2}</span>
      <span className="block ps-8">{line3}</span>
    </p>
  );
}

function HeroBackground({ src }) {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Temporary CSS office atmosphere — approved photograph still required */}
      <div
        className="absolute inset-0"
        style={{ backgroundImage: 'var(--gradient-hero-atmosphere)' }}
      />
      <img src={src} alt="" className="h-full w-full scale-105 object-cover opacity-55 blur-[1.5px] dark:opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061833]/80 via-[#0A3B78]/45 to-transparent dark:from-[#040D1C]/90 dark:via-[#081426]/65" />
      <div className="absolute inset-0 bg-gradient-to-l from-[#8EB9ED]/50 via-[#EAF2FF]/30 to-transparent dark:from-[#183354]/45 dark:via-[#112541]/25" />
      <div className="absolute inset-y-0 right-0 w-[48%] bg-gradient-to-l from-[#2378BC]/55 via-[#8EB9ED]/20 to-transparent dark:from-[#1e4068]/50 dark:via-[#183354]/15" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_35%,rgba(255,255,255,0.55)_0%,rgba(142,185,237,0.22)_32%,transparent_62%)] dark:bg-[radial-gradient(ellipse_at_72%_35%,rgba(142,185,237,0.12)_0%,rgba(24,51,84,0.2)_32%,transparent_62%)]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#071E45]/25 to-transparent dark:from-[#040D1C]/55" />
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{ backgroundImage: 'linear-gradient(to top, var(--theme-hero-fade-bottom), transparent)' }}
      />
    </div>
  );
}

function HeroSlide({ slide, active, locale, dir }) {
  const { t } = useTranslation();
  const content = slide.contentKey;

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-slow ${
        active ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
      aria-hidden={!active}
    >
      <HeroBackground src={slide.backgroundSrc} />

      <div className="relative container-hero grid h-full items-end gap-2 pb-10 pt-24 sm:pb-12 sm:pt-28 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-4 lg:pb-14 lg:pt-20 xl:pb-16">
        {/* Text — inline-start / right in RTL */}
        <div className="order-2 z-10 flex flex-col items-start pb-2 text-start lg:order-1 lg:pb-6 lg:ps-2 xl:ps-6">
          {/*
            Light mode places this copy on the blue field in English and on small screens.
            Use white there. Desktop RTL keeps navy type on the pale side.
          */}
          <h1
            className={`hero-copy-light max-w-[22rem] text-hero-title font-bold text-white sm:max-w-md xl:max-w-lg ${
              dir === 'rtl' ? 'lg:text-heading lg:[text-shadow:none]' : ''
            }`}
          >
            <span className="block">{t(`${content}.headlineLine1`)}</span>
            <span className="mt-1 block">
              <span>{t(`${content}.headlineLine2Before`)}</span>
              <span className="text-gold">{t(`${content}.headlineLine2Highlight`)}</span>
            </span>
          </h1>

          <div
            className={`mt-4 max-w-md space-y-1.5 text-hero-body font-medium text-white/95 sm:mt-5 ${
              dir === 'rtl' ? 'lg:text-heading/90 lg:[text-shadow:none]' : ''
            }`}
          >
            <p>{t(`${content}.descriptionLine1`)}</p>
            <p>{t(`${content}.descriptionLine2`)}</p>
          </div>

          <Link
            to={buildLocalizedPath(locale, slide.ctaPath)}
            className="btn-hero-cta mt-6 sm:mt-7"
            dir="ltr"
          >
            <span>{t(`${content}.ctaLabel`)}</span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy text-white">
              {/* IMAGE 02 places the circular chevron on the physical right */}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>

        {/* Portrait — inline-end / left in RTL, anchored to bottom */}
        <div className="order-1 relative h-full min-h-[280px] w-full lg:order-2 lg:min-h-0">
          {slide.showSlogan ? (
            <HeroSlogan
              line1={t('hero.sloganLine1')}
              line2={t('hero.sloganLine2')}
              line3={t('hero.sloganLine3')}
              dir={dir}
            />
          ) : null}

          <div className="absolute inset-x-0 bottom-0 top-6 mx-auto w-full max-w-[320px] sm:top-4 sm:max-w-[360px] lg:start-0 lg:end-auto lg:mx-0 lg:max-w-[420px] xl:max-w-[460px]">
            <img
              src={slide.portraitSrc}
              alt={t('hero.portraitAlt')}
              className="portrait-mask h-full w-full object-contain object-bottom drop-shadow-[0_18px_40px_rgba(7,30,69,0.28)]"
              width="460"
              height="560"
            />

            {slide.showLeadership ? (
              <LeadershipCaption
                name={t(`${content}.leadershipName`)}
                title={t(`${content}.leadershipTitle`)}
                iconAlt={t('hero.leadershipIconAlt')}
              />
            ) : null}
          </div>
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

        <div className="relative min-h-[560px] sm:min-h-[580px] lg:min-h-[500px] lg:aspect-[2.7/1] xl:min-h-[540px]">
          {slides.map((slide, index) => (
            <HeroSlide
              key={slide.id}
              slide={slide}
              active={index === activeIndex}
              locale={locale}
              dir={dir}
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
                      selected ? 'w-6 bg-gold' : 'w-2.5 bg-white/90 hover:bg-white'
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
