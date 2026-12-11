import { useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ClipboardList, MessageSquare, PenLine } from 'lucide-react';
import RequestProgressIndicator from '../components/request/RequestProgressIndicator';
import ServiceSelectionStep from '../components/request/ServiceSelectionStep';
import ProjectDetailsStep from '../components/request/ProjectDetailsStep';
import ContactInformationStep from '../components/request/ContactInformationStep';
import RequestReviewStep from '../components/request/RequestReviewStep';
import FormNavigation from '../components/request/FormNavigation';
import RequestConfirmation from '../components/request/RequestConfirmation';
import { useServiceRequestForm } from '../hooks/useServiceRequestForm';
import { usePageMeta } from '../hooks/usePageMeta';
import { useLocaleDirection } from '../hooks/useLocaleDirection';

const BENEFITS = [
  { icon: ClipboardList, key: 'benefitServices' },
  { icon: PenLine, key: 'benefitDetails' },
  { icon: MessageSquare, key: 'benefitContact' },
];

export default function ServiceRequestPage() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const dir = useLocaleDirection();
  const [params] = useSearchParams();
  const preselectedId = params.get('service') || '';
  const form = useServiceRequestForm(preselectedId, locale);
  const showForm = form.status === 'editing';

  usePageMeta({
    title: t('serviceRequest.metaTitle'),
    description: t('serviceRequest.metaDescription'),
  });

  const stepHeading = useMemo(() => t(`serviceRequest.steps.${['services', 'project', 'contact', 'review'][form.step]}`), [form.step, t]);

  return (
    <div className="request-page" dir={dir}>
      <div className="container-hero request-layout">
        <aside className="request-intro">
          <p className="request-kicker">{t('serviceRequest.label')}</p>
          <h1 className="mt-3 text-[clamp(1.8rem,1.4vw+1.3rem,2.6rem)] font-bold leading-tight text-heading">
            {t('serviceRequest.headline')}
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-body-text sm:text-base">
            {t('serviceRequest.description')}
          </p>
          <ul className="mt-6 hidden space-y-3 lg:block">
            {BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.key} className="flex items-start gap-3 text-sm leading-relaxed text-body-text">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{t(`serviceRequest.${item.key}`)}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 hidden lg:block">
            <RequestProgressIndicator
              variant="vertical"
              step={form.step}
              reached={form.reached}
              onSelect={form.goTo}
            />
          </div>
        </aside>

        <section className="request-panel" aria-label={stepHeading}>
          <p className="request-preview-banner">{t('serviceRequest.previewBanner')}</p>
          <div className="lg:hidden">
            <RequestProgressIndicator
              step={form.step}
              reached={form.reached}
              onSelect={form.goTo}
            />
          </div>

          {showForm ? (
            <form
              className="request-step"
              onSubmit={(event) => {
                event.preventDefault();
                if (form.step < 3) form.next();
                else form.submit();
              }}
            >
              {form.step === 0 ? (
                <ServiceSelectionStep
                  services={form.services}
                  values={form.values}
                  errors={form.errors}
                  onToggle={form.toggleService}
                  onToggleCustom={form.toggleCustom}
                />
              ) : null}
              {form.step === 1 ? (
                <ProjectDetailsStep
                  values={form.values}
                  errors={form.errors}
                  onChange={form.setField}
                  onAddFiles={form.addAttachments}
                  onRemoveFile={form.removeAttachment}
                />
              ) : null}
              {form.step === 2 ? (
                <ContactInformationStep
                  values={form.values}
                  errors={form.errors}
                  onChange={form.setField}
                />
              ) : null}
              {form.step === 3 ? (
                <RequestReviewStep
                  services={form.services}
                  values={form.values}
                  errors={form.errors}
                  onChange={form.setField}
                  onEdit={form.goTo}
                />
              ) : null}
              <FormNavigation
                step={form.step}
                submitting={form.submitting}
                onBack={form.back}
                onContinue={form.next}
                onSubmit={form.submit}
              />
            </form>
          ) : (
            <RequestConfirmation status={form.status} onEdit={form.editAgain} />
          )}
        </section>
      </div>
    </div>
  );
}
