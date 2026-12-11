import { useTranslation } from 'react-i18next';

export default function ContactSocialLinks({ socials = [] }) {
  const { t } = useTranslation();
  if (socials.length === 0) return null;

  return (
    <div className="mt-5">
      <h3 className="text-sm font-semibold text-white">{t('contactPage.socialLabel')}</h3>
      <ul className="mt-2 flex flex-wrap gap-2">
        {socials.map((item) => (
          <li key={item.id}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center rounded-full border border-white/20 px-3 text-sm font-semibold text-white outline-none hover:border-cyan hover:text-cyan focus-visible:shadow-[var(--focus-ring)]"
            >
              {t(`footer.social.${item.id}`)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
