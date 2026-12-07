/**
 * Soft gold / pale-blue organic backdrop for contact + testimonials.
 */
export default function ContactTestimonialsDecor() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1200 360"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="ct-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0049FD" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#02C5FD" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="ct-blue" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F3F6FC" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#E7EEFF" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <path
        d="M-40 40 C40 0 120 90 90 160 C55 240 -10 260 -40 220 Z"
        fill="url(#ct-gold)"
      />
      <path
        d="M700 40 C860 0 1040 80 1180 40 L1240 0 L1240 200 C1100 180 960 240 820 190 C740 155 700 100 700 40 Z"
        fill="url(#ct-blue)"
      />
      <path
        d="M420 260 C560 220 700 300 860 250 C980 215 1100 280 1240 240 L1240 360 L420 360 Z"
        fill="#F3F6FC"
        opacity="0.7"
      />
      <path
        d="M480 280 C560 255 620 310 580 340 C530 370 450 340 480 280 Z"
        fill="#0049FD"
        opacity="0.22"
      />
    </svg>
  );
}
