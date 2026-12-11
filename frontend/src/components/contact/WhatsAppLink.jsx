import { useTranslation } from 'react-i18next';

export default function WhatsAppLink({ number }) {
  const { t } = useTranslation();
  const digits = String(number || '').replace(/\D/g, '');
  if (!digits) return null;

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(t('contactPage.whatsappMessage'))}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex min-h-11 items-center rounded-full border border-white/25 px-4 text-sm font-semibold text-white outline-none hover:border-cyan hover:text-cyan focus-visible:shadow-[var(--focus-ring)]"
    >
      {t('contactPage.whatsappLabel')}
    </a>
  );
}
