export default function ServiceSelectionCard({
  id,
  title,
  description,
  icon,
  checked,
  onToggle,
}) {
  return (
    <label className={`request-choice${checked ? ' is-selected' : ''}`}>
      <input
        type="checkbox"
        className="request-choice-input"
        name="requested-services"
        value={id}
        checked={checked}
        onChange={onToggle}
      />
      <span className="request-choice-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-heading">{title}</span>
        {description ? (
          <span className="mt-1 block text-xs leading-relaxed text-body-text">{description}</span>
        ) : null}
      </span>
    </label>
  );
}
