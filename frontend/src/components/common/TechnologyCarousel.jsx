import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import TechnologyLogo from './TechnologyLogo';
import { useLocaleDirection } from '../../hooks/useLocaleDirection';

/**
 * Lightweight horizontal technology track.
 * Native overflow + scroll-snap; arrows only when content overflows.
 */
export default function TechnologyCarousel({ technologies }) {
  const { t } = useTranslation();
  const dir = useLocaleDirection();
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    const overflow = maxScroll > 4;

    if (!overflow) {
      setCanPrev(false);
      setCanNext(false);
      return;
    }

    const left = Math.abs(el.scrollLeft);
    /* RTL browsers may use negative scrollLeft — normalize with abs + edges */
    const atStart = left <= 4;
    const atEnd = left >= maxScroll - 4;

    if (dir === 'rtl') {
      /* In RTL, "previous" still means earlier in the logical list (Laravel side) */
      setCanPrev(!atStart);
      setCanNext(!atEnd);
    } else {
      setCanPrev(!atStart);
      setCanNext(!atEnd);
    }
  }, [dir]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return undefined;

    updateEdges();
    el.addEventListener('scroll', updateEdges, { passive: true });
    const resizeObserver = new ResizeObserver(updateEdges);
    resizeObserver.observe(el);

    return () => {
      el.removeEventListener('scroll', updateEdges);
      resizeObserver.disconnect();
    };
  }, [updateEdges, technologies]);

  const scrollByPage = (direction) => {
    const el = trackRef.current;
    if (!el) return;

    const amount = Math.max(el.clientWidth * 0.55, 120);
    const delta = direction === 'next' ? amount : -amount;

    /* Prefer logical scroll: in RTL, next advances toward the end of the track */
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.scrollBy({
      left: dir === 'rtl' ? -delta : delta,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="relative flex w-full items-center gap-1 sm:gap-2">
      <button
        type="button"
        className="technology-nav-btn shrink-0 disabled:cursor-default disabled:opacity-35"
        onClick={() => scrollByPage('prev')}
        disabled={!canPrev}
        aria-label={t('home.technologies.previous')}
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.25} aria-hidden="true" />
      </button>

      <div
        ref={trackRef}
        className="no-scrollbar flex min-w-0 flex-1 snap-x snap-mandatory items-center justify-between gap-2 overflow-x-auto overscroll-x-contain scroll-smooth px-1 py-1 sm:gap-3 md:gap-4"
        role="list"
        aria-label={t('home.technologies.carouselLabel')}
        dir="ltr"
      >
        {technologies.map((technology) => (
          <div
            key={technology.id}
            role="listitem"
            className="snap-center"
          >
            <TechnologyLogo technology={technology} />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="technology-nav-btn shrink-0 disabled:cursor-default disabled:opacity-35"
        onClick={() => scrollByPage('next')}
        disabled={!canNext}
        aria-label={t('home.technologies.next')}
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.25} aria-hidden="true" />
      </button>
    </div>
  );
}
