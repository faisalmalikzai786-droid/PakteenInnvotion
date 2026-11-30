/**
 * Organic golden / pale-blue decorations behind the services grid.
 * Single SVG coordinate system — decorative only, aria-hidden.
 */
export default function ServicesDecor() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1200 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="services-gold-soft" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD86A" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#F5B51C" stopOpacity="0.18" />
        </linearGradient>
        <linearGradient id="services-blue-soft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EAF2FF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#8EB9ED" stopOpacity="0.28" />
        </linearGradient>
      </defs>

      {/* Pale-blue organic layer — lower / mid backdrop */}
      <path
        d="M-40 210 C80 150 220 250 360 200 C520 140 680 240 860 190 C1000 150 1120 210 1240 170 L1240 340 L-40 340 Z"
        fill="url(#services-blue-soft)"
      />

      {/* Soft golden curve — outer left */}
      <path
        d="M-20 40 C40 10 110 70 95 140 C80 210 20 250 -30 280 Z"
        fill="url(#services-gold-soft)"
      />
      <path
        d="M30 260 C90 230 140 280 110 310 C70 340 20 320 10 290 Z"
        fill="#FFD86A"
        opacity="0.28"
      />

      {/* Subtle golden accent — outer right */}
      <path
        d="M1180 30 C1240 60 1220 150 1160 180 C1100 210 1080 90 1120 50 C1140 30 1160 20 1180 30 Z"
        fill="url(#services-gold-soft)"
      />
      <path
        d="M1100 220 C1160 200 1220 250 1200 300 C1170 340 1080 310 1090 260 Z"
        fill="#FFC43A"
        opacity="0.22"
      />
    </svg>
  );
}
