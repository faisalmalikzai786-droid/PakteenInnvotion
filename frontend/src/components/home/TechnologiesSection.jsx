import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import TechnologyCarousel from '../common/TechnologyCarousel';
import { getActiveTechnologies } from '../../data/technologies';

/**
 * H05 — Technologies showcase strip.
 * Single rounded navy container with heading + logo carousel.
 */
export default function TechnologiesSection() {
  const { t } = useTranslation();
  const headingId = useId();
  const technologies = getActiveTechnologies();

  return (
    <section
      id="technologies"
      className="technologies-section relative bg-background pb-5 pt-1 sm:pb-6 sm:pt-2"
      aria-labelledby={headingId}
    >
      <div className="px-3 sm:px-4 lg:px-5">
        <div className="technology-showcase mx-auto w-full max-w-[min(93.5vw,92rem)] px-2.5 py-2 sm:px-3.5 sm:py-2 md:px-4 md:py-[0.55rem]">
          <h2
            id={headingId}
            className="mb-1.5 text-center text-[0.78rem] font-semibold leading-snug text-white sm:mb-2 sm:text-[0.86rem] md:text-[0.92rem]"
          >
            {t('home.technologies.heading')}
          </h2>

          <TechnologyCarousel technologies={technologies} />
        </div>
      </div>
    </section>
  );
}
