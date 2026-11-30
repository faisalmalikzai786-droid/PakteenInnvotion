import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import StarRating from './StarRating';

/**
 * One-at-a-time testimonial carousel with arrows and pagination dots.
 */
export default function TestimonialCarousel({ testimonials }) {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const current = testimonials[index];
  const hasMultiple = count > 1;

  if (!current) return null;

  const goTo = (nextIndex) => {
    if (!hasMultiple) return;
    setIndex((nextIndex + count) % count);
  };

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="relative">
      <div
        className="testimonial-card relative mx-auto min-h-[9.5rem] px-8 py-5 text-center sm:min-h-[10rem] sm:px-10 sm:py-6"
        aria-live="polite"
        aria-atomic="true"
      >
        <Quote
          className="pointer-events-none absolute end-4 top-3 h-8 w-8 text-sky-blue/45 sm:h-10 sm:w-10"
          strokeWidth={1.25}
          aria-hidden="true"
        />

        <p
          className={`mx-auto max-w-md text-[0.8rem] leading-relaxed text-body-text sm:text-[0.86rem] ${
            prefersReduced ? '' : 'transition-opacity duration-200'
          }`}
        >
          {t(current.quoteKey)}
        </p>

        <p className="mt-3 text-sm font-bold text-heading sm:mt-3.5">
          {t(current.reviewerNameKey)}
        </p>

        {current.rating != null ? (
          <div className="mt-1.5 flex flex-col items-center gap-1">
            <StarRating rating={current.rating} />
            {current.isPlaceholder ? (
              <span className="text-[0.58rem] font-medium text-primary/70">
                {t('home.testimonials.placeholderLabel')}
              </span>
            ) : null}
          </div>
        ) : null}

        {hasMultiple ? (
          <>
            <button
              type="button"
              className="testimonial-nav absolute start-1 top-1/2 -translate-y-1/2 sm:start-2"
              onClick={() => goTo(index - 1)}
              aria-label={t('home.testimonials.previous')}
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="testimonial-nav absolute end-1 top-1/2 -translate-y-1/2 sm:end-2"
              onClick={() => goTo(index + 1)}
              aria-label={t('home.testimonials.next')}
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {hasMultiple ? (
        <div
          className="mt-3 flex items-center justify-center gap-1.5"
          role="tablist"
          aria-label={t('home.testimonials.paginationLabel')}
        >
          {testimonials.map((item, dotIndex) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={dotIndex === index}
              aria-label={t('home.testimonials.goToSlide', { number: dotIndex + 1 })}
              className={`h-2 w-2 rounded-full transition-colors duration-fast ${
                dotIndex === index
                  ? 'bg-heading'
                  : 'border border-theme-border bg-transparent'
              }`}
              onClick={() => setIndex(dotIndex)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
