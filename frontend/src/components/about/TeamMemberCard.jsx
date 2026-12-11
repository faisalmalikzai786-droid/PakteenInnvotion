import { useTranslation } from 'react-i18next';

export default function TeamMemberCard({ member }) {
  const { t } = useTranslation();
  const links = (member.links ?? []).filter((link) => link?.url);

  return (
    <article className="about-card flex h-full max-w-xl flex-col gap-4 sm:flex-row sm:items-start">
      <img
        src={member.photo}
        alt={t(member.photoAltKey)}
        className="h-24 w-24 shrink-0 rounded-full border border-theme-border object-cover"
        width="96"
        height="96"
        loading="lazy"
        decoding="async"
      />
      <div className="min-w-0 text-start">
        <h3 className="text-base font-bold text-heading">{t(member.nameKey)}</h3>
        <p className="mt-1 text-sm font-medium text-theme-icon">{t(member.roleKey)}</p>
        {member.bioKey ? (
          <p className="mt-2 text-sm leading-relaxed text-body-text">{t(member.bioKey)}</p>
        ) : null}
        {links.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-3">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  className="text-sm font-semibold text-primary underline-offset-4 hover:underline dark:text-cyan"
                >
                  {t(link.labelKey)}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
