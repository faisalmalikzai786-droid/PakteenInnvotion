import { Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/**
 * Compact golden star rating for testimonial cards.
 * Decorative visually; accessible name announces the rating value.
 */
export default function StarRating({ rating = 0, max = 5, className = '' }) {
  const { t } = useTranslation();
  const safe = Math.max(0, Math.min(max, Number(rating) || 0));

  return (
    <div
      className={`inline-flex items-center gap-0.5 ${className}`}
      role="img"
      aria-label={t('home.testimonials.ratingLabel', { rating: safe, max })}
    >
      {Array.from({ length: max }, (_, index) => (
        <Star
          key={index}
          className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
            index < safe ? 'fill-gold text-gold' : 'fill-transparent text-sky-blue/60'
          }`}
          strokeWidth={1.5}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
