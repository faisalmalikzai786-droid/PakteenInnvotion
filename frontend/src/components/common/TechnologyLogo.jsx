/**
 * Single technology logo with optical sizing for the navy strip.
 */
export default function TechnologyLogo({ technology, className = '' }) {
  return (
    <figure
      className={`flex h-8 w-[4.25rem] shrink-0 items-center justify-center sm:h-9 sm:w-[5rem] md:h-[2.15rem] md:w-[5.35rem] ${className}`}
    >
      <img
        src={technology.logo}
        alt={technology.name}
        width={80}
        height={34}
        loading="lazy"
        decoding="async"
        className="max-h-full max-w-full object-contain"
        draggable={false}
      />
    </figure>
  );
}
