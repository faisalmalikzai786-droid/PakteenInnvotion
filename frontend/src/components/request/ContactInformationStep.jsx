import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { CONTACT_METHODS, REQUEST_LIMITS } from '../../data/serviceRequest';

function FieldError({ id, message }) {
  const { t } = useTranslation();
  if (!message) return null;
  return (
    <p id={id} className="request-error" role="alert">
      {t(message)}
    </p>
  );
}

export default function ContactInformationStep({ values, errors, onChange }) {
  const { t } = useTranslation();
  const nameId = useId();
  const companyId = useId();
  const emailId = useId();
  const phoneId = useId();
  const countryId = useId();
  const messageId = useId();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-heading">{t('serviceRequest.contactTitle')}</h2>
        <p className="mt-1 text-sm leading-relaxed text-body-text">{t('serviceRequest.contactHelp')}</p>
      </div>

      <div>
        <label className="request-label" htmlFor={nameId}>
          {t('serviceRequest.fields.fullName')}
        </label>
        <input
          id={nameId}
          className="request-field"
          autoComplete="name"
          maxLength={REQUEST_LIMITS.fullName}
          value={values.fullName}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? `${nameId}-error` : undefined}
          onChange={(event) => onChange('fullName', event.target.value)}
        />
        <FieldError id={`${nameId}-error`} message={errors.fullName} />
      </div>

      <div>
        <label className="request-label" htmlFor={companyId}>
          {t('serviceRequest.fields.company')}
        </label>
        <input
          id={companyId}
          className="request-field"
          autoComplete="organization"
          maxLength={REQUEST_LIMITS.company}
          value={values.company}
          onChange={(event) => onChange('company', event.target.value)}
        />
        <FieldError id={`${companyId}-error`} message={errors.company} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="request-label" htmlFor={emailId}>
            {t('serviceRequest.fields.email')}
          </label>
          <input
            id={emailId}
            className="request-field"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={REQUEST_LIMITS.email}
            value={values.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email || errors.contactChannel ? `${emailId}-error` : undefined}
            onChange={(event) => onChange('email', event.target.value)}
          />
          <FieldError id={`${emailId}-error`} message={errors.email || errors.contactChannel} />
        </div>
        <div>
          <label className="request-label" htmlFor={phoneId}>
            {t('serviceRequest.fields.phone')}
          </label>
          <input
            id={phoneId}
            className="request-field"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={REQUEST_LIMITS.phone}
            placeholder="+93"
            value={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
            onChange={(event) => onChange('phone', event.target.value)}
          />
          <FieldError id={`${phoneId}-error`} message={errors.phone} />
        </div>
      </div>

      <div>
        <label className="request-label" htmlFor={countryId}>
          {t('serviceRequest.fields.country')}
        </label>
        <input
          id={countryId}
          className="request-field"
          autoComplete="country-name"
          maxLength={REQUEST_LIMITS.country}
          value={values.country}
          onChange={(event) => onChange('country', event.target.value)}
        />
      </div>

      <fieldset className="border-0 p-0">
        <legend className="request-label">{t('serviceRequest.fields.method')}</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {CONTACT_METHODS.map((method) => (
            <label key={method.id} className={`request-option${values.contactMethod === method.id ? ' is-selected' : ''}`}>
              <input
                type="radio"
                name="contact-method"
                value={method.id}
                checked={values.contactMethod === method.id}
                onChange={() => onChange('contactMethod', method.id)}
              />
              <span>{t(method.labelKey)}</span>
            </label>
          ))}
        </div>
        <FieldError id="contact-method-error" message={errors.contactMethod} />
      </fieldset>

      <div>
        <label className="request-label" htmlFor={messageId}>
          {t('serviceRequest.fields.message')}
        </label>
        <textarea
          id={messageId}
          className="request-field min-h-24"
          maxLength={REQUEST_LIMITS.message}
          value={values.message}
          onChange={(event) => onChange('message', event.target.value)}
        />
        <FieldError id={`${messageId}-error`} message={errors.message} />
      </div>
    </div>
  );
}
