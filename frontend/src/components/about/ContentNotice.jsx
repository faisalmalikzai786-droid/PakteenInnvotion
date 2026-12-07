import { useTranslation } from 'react-i18next';

export default function ContentNotice({ messageKey }) {
  const { t } = useTranslation();

  return (
    <p className="mb-5 max-w-3xl text-sm leading-relaxed text-muted">
      <span className="font-semibold text-heading">{t('common.devContentNotice')}. </span>
      {t(messageKey)}
    </p>
  );
}
