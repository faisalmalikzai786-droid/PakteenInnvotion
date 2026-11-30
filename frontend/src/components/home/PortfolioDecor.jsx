/**
 * Soft pale-blue organic backdrop for the portfolio section.
 * Decorative only — coherent SVG coordinate system.
 */
export default function PortfolioDecor() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1200 360"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="portfolio-blue-soft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAF2FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#8EB9ED" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <path
        d="M-30 80 C120 20 280 140 420 90 C580 30 740 150 900 95 C1040 50 1160 120 1240 80 L1240 360 L-30 360 Z"
        fill="url(#portfolio-blue-soft)"
      />
      <path
        d="M40 250 C180 210 320 290 480 240 C640 190 820 280 980 230 C1100 195 1200 250 1240 220 L1240 360 L40 360 Z"
        fill="#EAF2FF"
        opacity="0.55"
      />
      <path
        d="M1050 20 C1140 40 1180 110 1120 160 C1060 210 1000 90 1030 45 Z"
        fill="#FFD86A"
        opacity="0.16"
      />
    </svg>
  );
}
