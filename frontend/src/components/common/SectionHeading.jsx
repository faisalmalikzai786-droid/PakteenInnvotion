export default function SectionHeading({ children, as: Tag = 'h2', className = '', id }) {
  return (
    <Tag
      id={id}
      className={`text-[clamp(1.5rem,1.2vw+1.1rem,2.15rem)] font-bold leading-tight text-heading ${className}`}
    >
      {children}
    </Tag>
  );
}
