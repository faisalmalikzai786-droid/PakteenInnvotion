/**
 * Single technology logo with optical sizing for the navy strip.
 */
export default function TechnologyLogo({
  technology,
  className = '',
  decorative = false,
  floatIndex = 0,
}) {
  return (
    <figure
      className={`technology-logo flex h-8 w-[4.25rem] shrink-0 items-center justify-center sm:h-9 sm:w-[5rem] md:h-[2.15rem] md:w-[5.35rem] ${className}`}
      aria-hidden={decorative ? 'true' : undefined}
    >
      <span className="technology-logo-float" data-float-index={floatIndex}>
        <img
          src={technology.logo}
          alt={decorative ? '' : technology.name}
          width={80}
          height={34}
          loading="lazy"
          decoding="async"
          className="technology-logo-image max-h-full max-w-full object-contain"
          draggable={false}
        />
      </span>
    </figure>
  );
}
