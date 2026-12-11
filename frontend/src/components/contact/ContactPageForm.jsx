import { useId, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { submitContactInquiry } from '../../services/contactApi';

const NAME_MIN = 2;
const NAME_MAX = 100;
const EMAIL_MAX = 254;
const PHONE_MAX = 24;
const COMPANY_MAX = 120;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 3000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SUBJECTS = ['general', 'partnership', 'support', 'service', 'other'];

const INITIAL = {
  fullName: '',
  email: '',
  phone: '',
  companyName: '',
  subject: '',
  message: '',
};

function phoneIsValid(value) {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (!/^[+0-9()\-\s.]+$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '').length;
  return digits >= 7 && digits <= 15;
}

function validateFields(values, t) {
  const errors = {};
  const fullName = values.fullName.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const companyName = values.companyName.trim();
  const message = values.message.trim();

  if (!fullName) errors.fullName = t('contactPage.validation.nameRequired');
  else if (fullName.length < NAME_MIN || fullName.length > NAME_MAX) {
    errors.fullName = t('contactPage.validation.nameLength');
  }

  if (!email) errors.email = t('contactPage.validation.emailRequired');
  else if (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email)) {
    errors.email = t('contactPage.validation.emailInvalid');
  }

  if (!phoneIsValid(phone) || phone.length > PHONE_MAX) {
    errors.phone = t('contactPage.validation.phoneInvalid');
  }

  if (companyName.length > COMPANY_MAX) {
    errors.companyName = t('contactPage.validation.companyLength');
  }

  if (!SUBJECTS.includes(values.subject)) {
    errors.subject = t('contactPage.validation.subjectRequired');
  }

  if (!message) errors.message = t('contactPage.validation.messageRequired');
  else if (message.length < MESSAGE_MIN || message.length > MESSAGE_MAX) {
    errors.message = t('contactPage.validation.messageLength');
  }

  return errors;
}

export default function ContactPageForm() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const formId = useId();
  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const companyRef = useRef(null);
  const subjectRef = useRef(null);
  const messageRef = useRef(null);
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const backendReady = false;

  const updateField = (field) => (event) => {
    setValues((prev) => ({ ...prev, [field]: event.target.value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status) setStatus('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validateFields(values, t);
    setErrors(nextErrors);
    const fieldRefs = {
      fullName: fullNameRef,
      email: emailRef,
      phone: phoneRef,
      companyName: companyRef,
      subject: subjectRef,
      message: messageRef,
    };
    const firstInvalid = Object.keys(fieldRefs).find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus('');
      fieldRefs[firstInvalid].current?.focus();
      return;
    }

    if (!backendReady) {
      setStatus('unavailable');
      return;
    }

    setSubmitting(true);
    setStatus('');
    try {
      await submitContactInquiry({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        companyName: values.companyName.trim(),
        subject: values.subject,
        message: values.message.trim(),
        language: locale,
      });
      setValues(INITIAL);
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id={`${formId}-name`}
          label={t('contactPage.fields.fullName')}
          required
          error={errors.fullName}
        >
          <input
            ref={fullNameRef}
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={NAME_MAX}
            required
            placeholder={t('contactPage.placeholders.fullName')}
            value={values.fullName}
            onChange={updateField('fullName')}
            className={`contact-input ${errors.fullName ? 'contact-input-error' : ''}`}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${formId}-name-error` : undefined}
          />
        </Field>
        <Field
          id={`${formId}-email`}
          label={t('contactPage.fields.email')}
          required
          error={errors.email}
        >
          <input
            ref={emailRef}
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            dir="ltr"
            maxLength={EMAIL_MAX}
            required
            placeholder={t('contactPage.placeholders.email')}
            value={values.email}
            onChange={updateField('email')}
            className={`contact-input ${errors.email ? 'contact-input-error' : ''}`}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-error` : undefined}
          />
        </Field>
        <Field
          id={`${formId}-phone`}
          label={t('contactPage.fields.phone')}
          error={errors.phone}
        >
          <input
            ref={phoneRef}
            id={`${formId}-phone`}
            name="tel"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            dir="ltr"
            maxLength={PHONE_MAX}
            placeholder={t('contactPage.placeholders.phone')}
            value={values.phone}
            onChange={updateField('phone')}
            className={`contact-input ${errors.phone ? 'contact-input-error' : ''}`}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
          />
        </Field>
        <Field
          id={`${formId}-company`}
          label={t('contactPage.fields.company')}
          error={errors.companyName}
        >
          <input
            ref={companyRef}
            id={`${formId}-company`}
            name="organization"
            type="text"
            autoComplete="organization"
            maxLength={COMPANY_MAX}
            placeholder={t('contactPage.placeholders.company')}
            value={values.companyName}
            onChange={updateField('companyName')}
            className={`contact-input ${errors.companyName ? 'contact-input-error' : ''}`}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? `${formId}-company-error` : undefined}
          />
        </Field>
      </div>

      <Field
        id={`${formId}-subject`}
        label={t('contactPage.fields.subject')}
        required
        error={errors.subject}
      >
        <select
          ref={subjectRef}
          id={`${formId}-subject`}
          name="subject"
          required
          value={values.subject}
          onChange={updateField('subject')}
          className={`contact-input ${errors.subject ? 'contact-input-error' : ''}`}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? `${formId}-subject-error` : undefined}
        >
          <option value="">{t('contactPage.placeholders.subject')}</option>
          {SUBJECTS.map((id) => (
            <option key={id} value={id}>{t(`contactPage.subjects.${id}`)}</option>
          ))}
        </select>
      </Field>

      <Field
        id={`${formId}-message`}
        label={t('contactPage.fields.message')}
        required
        error={errors.message}
      >
        <textarea
          ref={messageRef}
          id={`${formId}-message`}
          name="message"
          rows={6}
          required
          maxLength={MESSAGE_MAX}
          placeholder={t('contactPage.placeholders.message')}
          value={values.message}
          onChange={updateField('message')}
          className={`contact-input contact-textarea ${errors.message ? 'contact-input-error' : ''}`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${formId}-message-error` : undefined}
        />
      </Field>

      <button
        type="submit"
        className="btn-gold min-h-11 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={submitting}
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>{submitting ? t('contactPage.sending') : t('contactPage.submit')}</span>
      </button>

      {status === 'unavailable' ? (
        <p className="contact-form-note" role="status">{t('contactPage.backendUnavailable')}</p>
      ) : null}
      {status === 'error' ? (
        <p className="contact-error" role="alert">{t('contactPage.submitError')}</p>
      ) : null}
      {status === 'success' ? (
        <p className="contact-form-note" role="status">{t('contactPage.submitSuccess')}</p>
      ) : null}
    </form>
  );
}

function Field({ id, label, required = false, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-heading">
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="contact-error" role="alert">{error}</p>
      ) : null}
    </div>
  );
}
