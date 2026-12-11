import { useId } from 'react';

// Geometry from the approved three-layer illustration.
// The blue accent is the original path. Only its lower-right corner is eased,
// so the two straight edges no longer meet in a pointed tip.
const BLUE_PATH = 'M148 42 C222 27 439 24 519 44 Q552 51 549 103 L547 210 Q545 267 500 271 L115 251 Q43 242 52 208 L84 105 Q100 57 148 42Z';
const GOLD_PATH = 'M423 31 C461 28 528 40 548 60 C563 77 552 101 540 127 L515.2 180 C507.6 196.3 482.5 203.6 471.5 189.4 L437 145Z';
const PHOTO_PATH = 'M169 24 C228 20 373 23 456 26 C492 28 502 57 506 103 C511 147 496 206 480 233 C468 253 441 251 411 248 L105 217 C67 214 55 194 65 161 L104 61 C117 34 137 24 169 24Z';

/**
 * Pass the existing approved image URL and localized alternative text.
 * If the photo is missing, omit src and pass a localized placeholderLabel.
 * This component owns all three layers and scales them as one composition.
 */
export default function CompanyBuildingFrame({
  src,
  alt,
  placeholderLabel = 'Company photograph pending',
  className = '',
}) {
  const uid = `building-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const clip = `${uid}-clip`;
  const blue = `${uid}-blue`;
  const gold = `${uid}-gold`;
  const goldLight = `${uid}-gold-light`;
  const sky = `${uid}-sky`;
  const title = `${uid}-title`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="45 15 520 265"
      width="100%"
      className={`block h-auto w-full ${className}`}
      role="img"
      aria-labelledby={title}
      focusable="false"
    >
      <title id={title}>{src ? alt : placeholderLabel}</title>
      <defs>
        <linearGradient id={blue} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--theme-building-blue-start)" />
          <stop offset="100%" stopColor="var(--theme-building-blue-end)" />
        </linearGradient>
        <linearGradient id={gold} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--theme-building-accent-start)" />
          <stop offset="100%" stopColor="var(--theme-building-accent-end)" />
        </linearGradient>
        <linearGradient id={goldLight} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--theme-building-accent-start)" />
          <stop offset="100%" stopColor="var(--theme-building-accent-end)" />
        </linearGradient>
        <style>{`[data-theme="light"] #about .about-accent-shape{fill:url(#${goldLight})}`}</style>
        <linearGradient id={sky} x1="0%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="var(--theme-building-blue-start)" />
          <stop offset="100%" stopColor="var(--theme-building-blue-end)" />
        </linearGradient>
        <clipPath id={clip} clipPathUnits="userSpaceOnUse">
          <path d={PHOTO_PATH} />
        </clipPath>
      </defs>
      <path d={BLUE_PATH} fill={`url(#${blue})`} />
      <path className="about-accent-shape" d={GOLD_PATH} fill={`url(#${gold})`} />
      <g clipPath={`url(#${clip})`}>
        <rect x="50" y="12" width="480" height="250" fill={`url(#${sky})`} />
        {src ? (
          <image
            href={src}
            x="50"
            y="12"
            width="480"
            height="250"
            preserveAspectRatio="xMidYMid slice"
          />
        ) : (
          <text x="282" y="137" textAnchor="middle" fontSize="12" fill="var(--theme-heading)">
            {placeholderLabel}
          </text>
        )}
      </g>
    </svg>
  );
}
