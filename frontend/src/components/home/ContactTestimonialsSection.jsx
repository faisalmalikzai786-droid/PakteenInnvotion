import { useId } from 'react';
import ContactSection from './ContactSection';
import TestimonialsSection from './TestimonialsSection';
import ContactTestimonialsDecor from './ContactTestimonialsDecor';
import { useLocaleDirection } from '../../hooks/useLocaleDirection';

/**
 * H07 + H08 combined composition.
 * Physical desktop layout (all locales): contact left, testimonials right.
 * Locale direction applies inside each column.
 */
export default function ContactTestimonialsSection() {
  const dir = useLocaleDirection();
  const contactHeadingId = useId();
  const testimonialsHeadingId = useId();

  return (
    <section
      id="contact-testimonials"
      className="contact-testimonials-section relative overflow-hidden bg-background pb-2 pt-4 sm:pb-3 sm:pt-5 lg:pt-6"
      style={{ backgroundImage: 'var(--theme-section-gradient-soft)' }}
      aria-labelledby={`${contactHeadingId} ${testimonialsHeadingId}`}
    >
      <ContactTestimonialsDecor />

      <div className="container-hero relative">
        <div
          className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6 xl:gap-8"
          dir="ltr"
        >
          <div dir={dir}>
            <ContactSection headingId={contactHeadingId} />
          </div>
          <div dir={dir}>
            <TestimonialsSection headingId={testimonialsHeadingId} />
          </div>
        </div>
      </div>
    </section>
  );
}
