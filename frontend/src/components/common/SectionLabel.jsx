export default function SectionLabel({ children, tone = 'gold', className = '' }) {
  const toneClass =
    tone === 'navy'
      ? 'bg-navy text-white'
      : 'bg-gradient-to-r from-gold-light via-gold to-gold-dark text-navy';

  return (
    <span
      className={`inline-flex items-center rounded-pill px-4 py-1.5 text-xs font-semibold tracking-wide sm:text-sm ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}
