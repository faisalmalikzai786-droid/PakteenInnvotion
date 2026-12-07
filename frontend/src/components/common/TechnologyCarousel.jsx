import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import TechnologyLogo from './TechnologyLogo';
import { useLocaleDirection } from '../../hooks/useLocaleDirection';

/** Pixels per second during normal playback. One direction only. */
const MARQUEE_SPEED = 35;
const NUDGE_MS = 280;
const SPEED_RAMP_MS = 600;
const FLOAT_PERIOD = 4;
const FLOAT_AMPLITUDE = 3;
const FLOAT_STAGGER = 0.3;

function wrap(value, size) {
  if (size <= 0) return 0;
  return ((value % size) + size) % size;
}

function easeInOut(progress) {
  return progress < 0.5
    ? 2 * progress * progress
    : 1 - ((-2 * progress + 2) ** 2) / 2;
}

function logoFrom(target) {
  if (!target || typeof target.closest !== 'function') return null;
  return target.closest('.technology-logo');
}

/**
 * Continuous floating technology marquee.
 * Horizontal motion stays on the track. Vertical float stays on each logo.
 */
export default function TechnologyCarousel({ technologies }) {
  const { t } = useTranslation();
  const dir = useLocaleDirection();
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const segmentRef = useRef(null);
  const segmentWidthRef = useRef(0);
  const itemStepRef = useRef(96);
  const pausedRef = useRef(false);
  const reducedRef = useRef(false);
  const inViewRef = useRef(true);
  const dragRef = useRef(null);
  const lastRef = useRef(0);
  const motionRef = useRef({
    base: 0,
    nudge: 0,
    nudgeFrom: 0,
    nudgeTo: 0,
    nudgeStart: 0,
    nudgeDuration: 0,
    nudging: false,
  });
  const floatTimeRef = useRef(0);
  const floatersRef = useRef([]);
  const hoveringRef = useRef(false);
  const speedRef = useRef({
    current: 1,
    from: 1,
    to: 1,
    start: 0,
    active: false,
  });
  const [copies, setCopies] = useState(3);
  const [userPaused, setUserPaused] = useState(false);

  const setSpeedTarget = useCallback((target) => {
    const speed = speedRef.current;
    if (speed.to === target && (speed.active || speed.current === target)) return;
    speed.from = speed.current;
    speed.to = target;
    speed.start = performance.now();
    speed.active = true;
  }, []);

  useEffect(() => {
    pausedRef.current = userPaused;
  }, [userPaused]);

  const paint = useCallback(() => {
    const width = segmentWidthRef.current;
    const motion = motionRef.current;
    const offset = wrap(motion.base + motion.nudge, width);
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-offset}px,0,0)`;
    }
  }, []);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track || technologies.length === 0) return;

    const segments = [...track.querySelectorAll('.technology-marquee-segment')];
    if (segments.length < 2) return;

    const viewportWidth = viewport.clientWidth;
    const period = Math.abs(
      segments[1].getBoundingClientRect().left - segments[0].getBoundingClientRect().left,
    );
    if (!(period > 1) || !(viewportWidth > 1)) return;

    const needed = Math.max(3, Math.ceil(viewportWidth / period) + 2);
    if (needed !== copies) {
      setCopies(needed);
      return;
    }

    const previous = segmentWidthRef.current;
    if (previous > 1 && Math.abs(previous - period) > 0.5) {
      const motion = motionRef.current;
      const progress = wrap(motion.base + motion.nudge, previous) / previous;
      motion.base = progress * period;
      motion.nudge = 0;
      motion.nudgeFrom = 0;
      motion.nudgeTo = 0;
      motion.nudging = false;
    }
    segmentWidthRef.current = period;

    const logo = segments[0].querySelector('.technology-logo');
    if (logo) {
      const styles = window.getComputedStyle(segments[0]);
      const gap = Number.parseFloat(styles.columnGap || styles.gap) || 0;
      itemStepRef.current = logo.getBoundingClientRect().width + gap;
    }

    floatersRef.current = [...viewport.querySelectorAll('.technology-logo-float')];
    paint();
  }, [copies, paint, technologies.length]);

  useLayoutEffect(() => {
    measure();
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport) return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    if (track) observer.observe(track);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => {
      reducedRef.current = media.matches;
      if (media.matches) {
        speedRef.current.current = 0;
        speedRef.current.to = 0;
        speedRef.current.active = false;
        return;
      }
      if (!pausedRef.current && !hoveringRef.current) setSpeedTarget(1);
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [setSpeedTarget]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    let frame = 0;
    const tick = (now) => {
      if (!inViewRef.current) {
        frame = 0;
        lastRef.current = 0;
        return;
      }

      if (!lastRef.current) lastRef.current = now;
      const delta = Math.min(0.05, (now - lastRef.current) / 1000);
      lastRef.current = now;

      const motion = motionRef.current;
      const speed = speedRef.current;
      if (reducedRef.current) {
        speed.current = 0;
        speed.to = 0;
        speed.active = false;
      } else if (speed.active) {
        const progress = Math.min(1, (now - speed.start) / SPEED_RAMP_MS);
        speed.current = speed.from + (speed.to - speed.from) * easeInOut(progress);
        if (progress >= 1) {
          speed.current = speed.to;
          speed.active = false;
        }
      }

      const period = segmentWidthRef.current;
      const viewportWidth = viewport.clientWidth;
      const covered = period > 1
        && viewportWidth > 1
        && trackRef.current
        && trackRef.current.scrollWidth + 1 >= period + viewportWidth;
      const rate = speed.current;
      if (covered && rate > 0) {
        motion.base += MARQUEE_SPEED * rate * delta;
        floatTimeRef.current += delta * rate;
      }

      const drag = dragRef.current;
      if (drag) {
        const cruise = motion.base - drag.baseAtDown;
        motion.nudge = drag.originNudge - drag.dx - cruise;
        motion.nudging = false;
      } else if (motion.nudging) {
        if (motion.nudgeDuration <= 0) {
          motion.nudge = motion.nudgeTo;
          motion.nudging = false;
        } else {
          const progress = Math.min(1, (now - motion.nudgeStart) / motion.nudgeDuration);
          motion.nudge = motion.nudgeFrom + (motion.nudgeTo - motion.nudgeFrom) * easeInOut(progress);
          if (progress >= 1) motion.nudging = false;
        }
      }

      paint();
      const floatTime = floatTimeRef.current;
      const floaters = floatersRef.current;
      for (let index = 0; index < floaters.length; index += 1) {
        const node = floaters[index];
        const slot = Number(node.dataset.floatIndex) || 0;
        const y = reducedRef.current
          ? 0
          : Math.sin(((floatTime + slot * FLOAT_STAGGER) / FLOAT_PERIOD) * Math.PI * 2) * FLOAT_AMPLITUDE;
        node.style.transform = `translate3d(0,${y.toFixed(2)}px,0)`;
      }
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame) return;
      lastRef.current = 0;
      frame = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
      if (entry.isIntersecting) start();
    });
    observer.observe(viewport);
    if (inViewRef.current) start();

    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [paint]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return undefined;

    const onTouchMove = (event) => {
      const drag = dragRef.current;
      const touch = event.touches[0];
      if (!drag || !touch) return;
      const dx = touch.clientX - drag.startX;
      const dy = touch.clientY - drag.startY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 6) {
        event.preventDefault();
      }
    };

    viewport.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => viewport.removeEventListener('touchmove', onTouchMove);
  }, []);

  const nudge = (logicalDirection) => {
    const step = itemStepRef.current || 96;
    const motion = motionRef.current;
    const origin = motion.nudging ? motion.nudgeTo : motion.nudge;
    motion.nudgeFrom = motion.nudge;
    motion.nudgeTo = origin + logicalDirection * step;
    motion.nudgeStart = performance.now();
    motion.nudgeDuration = reducedRef.current ? 0 : NUDGE_MS;
    motion.nudging = true;
  };

  const onLogoOver = (event) => {
    if (event.pointerType !== 'mouse') return;
    const logo = logoFrom(event.target);
    if (!logo || logoFrom(event.relatedTarget)) return;
    hoveringRef.current = true;
    if (!reducedRef.current) setSpeedTarget(0);
  };

  const onLogoOut = (event) => {
    if (event.pointerType !== 'mouse') return;
    const logo = logoFrom(event.target);
    if (!logo || logoFrom(event.relatedTarget)) return;
    hoveringRef.current = false;
    if (!pausedRef.current && !reducedRef.current) setSpeedTarget(1);
  };

  const togglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setUserPaused(next);
    if (reducedRef.current) return;
    setSpeedTarget(next || hoveringRef.current ? 0 : 1);
  };

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const motion = motionRef.current;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      dx: 0,
      originNudge: motion.nudge,
      baseAtDown: motion.base,
    };
    motion.nudging = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;
    drag.dx = event.clientX - drag.startX;
  };

  const endDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;
    dragRef.current = null;
  };

  const onKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      nudge(dir === 'rtl' ? 1 : -1);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      nudge(dir === 'rtl' ? -1 : 1);
    }
  };

  const sequences = [];
  for (let copy = 0; copy < copies; copy += 1) {
    sequences.push(
      <ul
        key={copy}
        ref={copy === 0 ? segmentRef : undefined}
        className="technology-marquee-segment"
        aria-hidden={copy === 0 ? undefined : true}
      >
        {technologies.map((technology, index) => (
          <TechnologyLogo
            key={`${technology.id}-${copy}`}
            technology={technology}
            decorative={copy > 0}
            floatIndex={index}
          />
        ))}
      </ul>,
    );
  }

  return (
    <div className="relative flex w-full items-center gap-1 sm:gap-2">
      <button
        type="button"
        className="technology-nav-btn shrink-0"
        onClick={() => nudge(-1)}
        aria-label={t('home.technologies.previous')}
      >
        <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.25} aria-hidden="true" />
      </button>

      <div
        ref={viewportRef}
        className="technology-marquee"
        dir="ltr"
        tabIndex={0}
        aria-label={t('home.technologies.carouselLabel')}
        onKeyDown={onKeyDown}
        onPointerOver={onLogoOver}
        onPointerOut={onLogoOut}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={trackRef} className="technology-marquee-track" dir="ltr">
          {sequences}
        </div>
      </div>

      <button
        type="button"
        className="technology-nav-btn shrink-0"
        onClick={() => nudge(1)}
        aria-label={t('home.technologies.next')}
      >
        <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.25} aria-hidden="true" />
      </button>

      <button
        type="button"
        className="sr-only focus:not-sr-only focus:absolute focus:end-11 focus:top-1/2 focus:z-[1] focus:-translate-y-1/2 focus:rounded-full focus:bg-white/15 focus:px-2.5 focus:py-1 focus:text-xs focus:font-semibold focus:text-heading"
        aria-pressed={userPaused}
        onClick={togglePause}
      >
        {userPaused ? t('home.technologies.play') : t('home.technologies.pause')}
      </button>
    </div>
  );
}
