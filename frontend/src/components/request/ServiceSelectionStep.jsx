import { useTranslation } from 'react-i18next';
import { Sparkles } from 'lucide-react';
import ServiceIcon from '../common/ServiceIcon';
import ServiceSelectionCard from './ServiceSelectionCard';

export default function ServiceSelectionStep({ services, values, errors, onToggle, onToggleCustom }) {
  const { t } = useTranslation();

  return (
    <fieldset className="min-w-0 border-0 p-0">
      <legend className="text-lg font-bold text-heading">{t('serviceRequest.servicesTitle')}</legend>
      <p className="mt-1 text-sm leading-relaxed text-body-text">{t('serviceRequest.servicesHelp')}</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {services.map((service) => (
          <ServiceSelectionCard
            key={service.id}
            id={service.id}
            title={t(service.homeTitleKey || service.titleKey)}
            description={t(service.homeSummaryKey || service.summaryKey)}
            icon={<ServiceIcon name={service.icon} className="!h-5 !w-5" />}
            checked={values.serviceIds.includes(service.id)}
            onToggle={() => onToggle(service.id)}
          />
        ))}
        <ServiceSelectionCard
          id="custom"
          title={t('serviceRequest.customTitle')}
          description={t('serviceRequest.customHelp')}
          icon={<Sparkles className="h-5 w-5 text-theme-icon" aria-hidden="true" />}
          checked={values.customProject}
          onToggle={onToggleCustom}
        />
      </div>
      {errors.services ? (
        <p className="request-error" role="alert">
          {t(errors.services)}
        </p>
      ) : null}
    </fieldset>
  );
}
