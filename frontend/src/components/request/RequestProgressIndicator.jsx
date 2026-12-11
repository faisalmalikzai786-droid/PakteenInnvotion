import { useTranslation } from 'react-i18next';
import { REQUEST_STEPS } from '../../data/serviceRequest';

export default function RequestProgressIndicator({ step, reached, onSelect, variant = 'horizontal' }) {
  const { t } = useTranslation();

  return (
    <ol
      className={variant === 'vertical' ? 'request-progress request-progress-vertical' : 'request-progress'}
      aria-label={t('serviceRequest.progressLabel')}
    >
      {REQUEST_STEPS.map((id, index) => {
        const complete = index < step || (index <= reached && index !== step);
        const current = index === step;
        const enabled = index <= reached;
        return (
          <li key={id} className="request-progress-item">
            <button
              type="button"
              className={`request-progress-button${current ? ' is-current' : ''}${complete && !current ? ' is-complete' : ''}`}
              aria-current={current ? 'step' : undefined}
              disabled={!enabled}
              onClick={() => onSelect(index)}
            >
              <span className="request-progress-index" aria-hidden="true">
                {index + 1}
              </span>
              <span>{t(`serviceRequest.steps.${id}`)}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
