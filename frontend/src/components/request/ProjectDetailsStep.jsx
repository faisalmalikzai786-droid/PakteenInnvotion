import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { BUDGET_OPTIONS, REQUEST_LIMITS, TIMELINE_OPTIONS } from '../../data/serviceRequest';
import AttachmentInput from './AttachmentInput';

function FieldError({ id, message }) {
  const { t } = useTranslation();
  if (!message) return null;
  return (
    <p id={id} className="request-error" role="alert">
      {t(message)}
    </p>
  );
}

export default function ProjectDetailsStep({ values, errors, onChange, onAddFiles, onRemoveFile }) {
  const { t } = useTranslation();
  const titleId = useId();
  const descriptionId = useId();
  const websiteId = useId();
  const budgetId = useId();
  const timelineId = useId();
  const customId = useId();
  const notesId = useId();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-heading">{t('serviceRequest.projectTitle')}</h2>
        <p className="mt-1 text-sm leading-relaxed text-body-text">{t('serviceRequest.projectHelp')}</p>
      </div>

      <div>
        <label className="request-label" htmlFor={titleId}>
          {t('serviceRequest.fields.projectTitle')}
        </label>
        <input
          id={titleId}
          className="request-field"
          maxLength={REQUEST_LIMITS.title}
          value={values.projectTitle}
          aria-invalid={Boolean(errors.projectTitle)}
          aria-describedby={errors.projectTitle ? `${titleId}-error` : undefined}
          onChange={(event) => onChange('projectTitle', event.target.value)}
        />
        <FieldError id={`${titleId}-error`} message={errors.projectTitle} />
      </div>

      <div>
        <label className="request-label" htmlFor={descriptionId}>
          {t('serviceRequest.fields.projectDescription')}
        </label>
        <textarea
          id={descriptionId}
          className="request-field min-h-32"
          maxLength={REQUEST_LIMITS.description}
          value={values.projectDescription}
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={errors.projectDescription ? `${descriptionId}-error` : undefined}
          onChange={(event) => onChange('projectDescription', event.target.value)}
        />
        <FieldError id={`${descriptionId}-error`} message={errors.projectDescription} />
      </div>

      <div>
        <label className="request-label" htmlFor={websiteId}>
          {t('serviceRequest.fields.website')}
        </label>
        <input
          id={websiteId}
          className="request-field"
          inputMode="url"
          maxLength={REQUEST_LIMITS.websiteUrl}
          placeholder="https://"
          value={values.websiteUrl}
          aria-invalid={Boolean(errors.websiteUrl)}
          aria-describedby={errors.websiteUrl ? `${websiteId}-error` : undefined}
          onChange={(event) => onChange('websiteUrl', event.target.value)}
        />
        <FieldError id={`${websiteId}-error`} message={errors.websiteUrl} />
      </div>

      <fieldset className="border-0 p-0">
        <legend className="request-label">{t('serviceRequest.fields.budget')}</legend>
        <p className="mb-2 text-xs leading-relaxed text-body-text">{t('serviceRequest.budgetNote')}</p>
        <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-describedby={errors.budget ? budgetId : undefined}>
          {BUDGET_OPTIONS.map((option) => (
            <label key={option.id} className={`request-option${values.budget === option.id ? ' is-selected' : ''}`}>
              <input
                type="radio"
                name="budget"
                value={option.id}
                checked={values.budget === option.id}
                onChange={() => onChange('budget', option.id)}
              />
              <span>{t(option.labelKey)}</span>
            </label>
          ))}
        </div>
        <FieldError id={budgetId} message={errors.budget} />
      </fieldset>

      <fieldset className="border-0 p-0">
        <legend className="request-label">{t('serviceRequest.fields.timeline')}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {TIMELINE_OPTIONS.map((option) => (
            <label key={option.id} className={`request-option${values.timeline === option.id ? ' is-selected' : ''}`}>
              <input
                type="radio"
                name="timeline"
                value={option.id}
                checked={values.timeline === option.id}
                onChange={() => onChange('timeline', option.id)}
              />
              <span>{t(option.labelKey)}</span>
            </label>
          ))}
        </div>
        <FieldError id={timelineId} message={errors.timeline} />
        {values.timeline === 'custom' ? (
          <div className="mt-3">
            <label className="request-label" htmlFor={customId}>
              {t('serviceRequest.fields.customTimeline')}
            </label>
            <input
              id={customId}
              className="request-field"
              maxLength={REQUEST_LIMITS.customTimeline}
              value={values.customTimeline}
              aria-invalid={Boolean(errors.customTimeline)}
              onChange={(event) => onChange('customTimeline', event.target.value)}
            />
            <FieldError id={`${customId}-error`} message={errors.customTimeline} />
          </div>
        ) : null}
      </fieldset>

      <div>
        <label className="request-label" htmlFor={notesId}>
          {t('serviceRequest.fields.additional')}
        </label>
        <textarea
          id={notesId}
          className="request-field min-h-24"
          maxLength={REQUEST_LIMITS.additionalRequirements}
          value={values.additionalRequirements}
          onChange={(event) => onChange('additionalRequirements', event.target.value)}
        />
        <FieldError id={`${notesId}-error`} message={errors.additionalRequirements} />
      </div>

      <AttachmentInput
        files={values.attachments}
        error={errors.attachments}
        onAdd={onAddFiles}
        onRemove={onRemoveFile}
      />
    </div>
  );
}
