import { useEffect, useId, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/**
 * Organic footer crown — blue left, gold right, white separator, navy body join.
 * All layers share one SVG coordinate system (viewBox 0 0 1024 84).
 * Gentle native SVG path morphing; static when prefers-reduced-motion.
 */

/* Initial geometry (approved Phase 05 paths) */
const GOLD_A =
  'M 690 72 C 812 68, 879 20, 951 21 C 982 20, 1008 27, 1024 29 L 1024 84 L 690 84 Z';
const BLUE_A =
  'M 0 0 C 105 -4, 176 52, 292 61 C 338 64, 375 57, 410 54 L 410 84 L 0 84 Z';
const WHITE_A =
  'M 0 22 C 104 17, 180 65, 305 64 C 345 64, 381 57, 410 54 L 410 84 L 0 84 Z';
const NAVY_A =
  'M 0 28 C 105 22, 185 70, 315 64 C 390 60, 446 39, 537 51 C 611 60, 661 69, 737 58 C 830 45, 934 19, 1024 38 L 1024 84 L 0 84 Z';

/* Mid-cycle morphs — ~40% larger amplitude; identical commands; bottom at y=84 */
const GOLD_B =
  'M 690 61 C 812 57, 879 9, 951 10 C 982 9, 1008 17, 1024 19 L 1024 84 L 690 84 Z';
const BLUE_B =
  'M 0 11 C 105 7, 176 41, 292 50 C 338 53, 375 47, 410 43 L 410 84 L 0 84 Z';
const WHITE_B =
  'M 0 33 C 104 28, 180 54, 305 53 C 345 53, 381 47, 410 43 L 410 84 L 0 84 Z';
const NAVY_B =
  'M 0 39 C 105 33, 185 59, 315 53 C 390 49, 446 50, 537 40 C 611 49, 661 58, 737 47 C 830 34, 934 30, 1024 27 L 1024 84 L 0 84 Z';

/* Narrower screens: compact amplitude (~40% above prior mobile deltas) */
const GOLD_B_MOBILE =
  'M 690 65 C 812 61, 879 13, 951 14 C 982 13, 1008 21, 1024 23 L 1024 84 L 690 84 Z';
const BLUE_B_MOBILE =
  'M 0 7 C 105 3, 176 45, 292 54 C 338 57, 375 51, 410 47 L 410 84 L 0 84 Z';
const WHITE_B_MOBILE =
  'M 0 29 C 104 24, 180 58, 305 57 C 345 57, 381 51, 410 47 L 410 84 L 0 84 Z';
const NAVY_B_MOBILE =
  'M 0 35 C 105 29, 185 63, 315 57 C 390 53, 446 46, 537 44 C 611 53, 661 62, 737 51 C 830 38, 934 26, 1024 31 L 1024 84 L 0 84 Z';

const SPLINE = '0.42 0 0.58 1;0.42 0 0.58 1';

function MorphAnimate({ values, dur, begin }) {
  return (
    <animate
      attributeName="d"
      values={values}
      dur={dur}
      begin={begin}
      repeatCount="indefinite"
      calcMode="spline"
      keyTimes="0;0.5;1"
      keySplines={SPLINE}
    />
  );
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

function useCompactWaveAmplitude() {
  const [compact, setCompact] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const onChange = () => setCompact(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return compact;
}

export default function FooterWave({ className = '' }) {
  const { t } = useTranslation();
  const svgRef = useRef(null);
  const labelId = useId();
  const reducedMotion = usePrefersReducedMotion();
  const compact = useCompactWaveAmplitude();
  const [paused, setPaused] = useState(false);
  const animate = !reducedMotion;

  const goldB = compact ? GOLD_B_MOBILE : GOLD_B;
  const blueB = compact ? BLUE_B_MOBILE : BLUE_B;
  const whiteB = compact ? WHITE_B_MOBILE : WHITE_B;
  const navyB = compact ? NAVY_B_MOBILE : NAVY_B;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || reducedMotion) return undefined;

    if (paused) {
      svg.pauseAnimations();
    } else {
      svg.unpauseAnimations();
    }
    return undefined;
  }, [paused, reducedMotion]);

  return (
    <div className="relative">
      <svg
        ref={svgRef}
        viewBox="0 0 1024 84"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
        className={`footer-wave ${className}`}
      >
        {/* Golden upper-right layer */}
        <path d={GOLD_A} fill="var(--theme-wave-secondary)">
          {animate ? (
            <MorphAnimate
              values={`${GOLD_A};${goldB};${GOLD_A}`}
              dur="3.8s"
              begin="-0.65s"
            />
          ) : null}
        </path>

        {/* Blue upper-left layer */}
        <path d={BLUE_A} fill="var(--theme-wave-primary)">
          {animate ? (
            <MorphAnimate values={`${BLUE_A};${blueB};${BLUE_A}`} dur="4.2s" begin="0s" />
          ) : null}
        </path>

        {/* Pale separator on the left — synced with navy; theme-aware fill */}
        <path d={WHITE_A} fill="var(--theme-wave-separator)">
          {animate ? (
            <MorphAnimate values={`${WHITE_A};${whiteB};${WHITE_A}`} dur="3.5s" begin="0s" />
          ) : null}
        </path>

        {/* Main footer wave — joins footer body; bottom edge stationary */}
        <path d={NAVY_A} fill="var(--theme-footer)">
          {animate ? (
            <MorphAnimate values={`${NAVY_A};${navyB};${NAVY_A}`} dur="3.5s" begin="0s" />
          ) : null}
        </path>
      </svg>

      {animate ? (
        <button
          type="button"
          className="footer-wave-toggle absolute bottom-1 end-2 z-[1] inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-navy/55 text-white/90 backdrop-blur-[1px] transition-opacity duration-fast hover:bg-navy/75 focus-visible:shadow-[0_0_0_3px_rgba(2,197,253,0.55)] sm:bottom-1.5 sm:end-3"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          aria-labelledby={labelId}
        >
          <span id={labelId} className="sr-only">
            {paused ? t('footer.resumeWaveAnimation') : t('footer.pauseWaveAnimation')}
          </span>
          {paused ? (
            <Play className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
          ) : (
            <Pause className="h-3 w-3" strokeWidth={2.25} aria-hidden="true" />
          )}
        </button>
      ) : null}
    </div>
  );
}
