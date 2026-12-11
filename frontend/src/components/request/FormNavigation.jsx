import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function FormNavigation({ step, submitting, onBack, onContinue, onSubmit }) {
  const { t } = useTranslation();
  const last = step === 3;

  return (
    <div className="request-nav">
      {step > 0 ? (
        <button type="button" className="request-secondary" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          <span>{t('serviceRequest.back')}</span>
        </button>
      ) : (
        <span />
      )}
      {last ? (
        <button type="button" className="btn-gold min-h-11" disabled={submitting} onClick={onSubmit}>
          {submitting ? t('serviceRequest.submitting') : t('serviceRequest.submit')}
        </button>
      ) : (
        <button type="button" className="btn-gold min-h-11" onClick={onContinue}>
          <span>{t('serviceRequest.continue')}</span>
          <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
