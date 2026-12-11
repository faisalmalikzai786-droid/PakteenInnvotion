import { useTranslation } from 'react-i18next';

export default function RequestConfirmation({ status, onEdit }) {
  const { t } = useTranslation();
  const failed = status === 'error';

  return (
    <div className="request-confirm" role="status">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
        {t('serviceRequest.previewLabel')}
      </p>
      <h2 className="mt-2 text-xl font-bold text-heading">
        {failed ? t('serviceRequest.errorTitle') : t('serviceRequest.previewTitle')}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-body-text">
        {failed ? t('serviceRequest.errorBody') : t('serviceRequest.previewBody')}
      </p>
      <button type="button" className="btn-gold mt-5 min-h-11" onClick={onEdit}>
        {t('serviceRequest.backToReview')}
      </button>
    </div>
  );
}
