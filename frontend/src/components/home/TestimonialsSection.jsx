import { MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import TestimonialCarousel from '../common/TestimonialCarousel';
import { getHomepageTestimonials } from '../../data/testimonials';

/**
 * Client testimonials panel (physical right in RTL reference).
 */
export default function TestimonialsSection({ headingId }) {
  const { t } = useTranslation();
  const testimonials = getHomepageTestimonials();

  return (
    <div className="flex h-full flex-col justify-center">
      <div className="mb-3 flex flex-col items-center text-center">
        <span className="mb-1.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white shadow-sm">
          <MessageCircle className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
        </span>
        <h3
          id={headingId}
          className="text-[0.95rem] font-bold text-heading sm:text-[1.05rem]"
        >
          {t('home.testimonials.heading')}
        </h3>
        <p className="mt-1 max-w-sm text-xs leading-relaxed text-body-text sm:text-sm">
          {t('home.testimonials.description')}
        </p>
        <span className="mt-1.5 h-0.5 w-10 rounded-full bg-primary/80" aria-hidden="true" />
      </div>

      {testimonials.length === 0 ? (
        <p className="rounded-[14px] bg-surface/80 px-4 py-8 text-center text-sm text-body-text shadow-sm">
          {t('home.testimonials.emptyState')}
        </p>
      ) : (
        <TestimonialCarousel testimonials={testimonials} />
      )}
    </div>
  );
}
