import { useId, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const NAME_MIN = 2;
const NAME_MAX = 100;
const EMAIL_MAX = 254;
const MESSAGE_MIN = 10;
const MESSAGE_MAX = 3000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL = { name: '', email: '', message: '' };

function validateFields(values, t) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = t('home.contact.validation.nameRequired');
  } else if (name.length < NAME_MIN || name.length > NAME_MAX) {
    errors.name = t('home.contact.validation.nameLength');
  }

  if (!email) {
    errors.email = t('home.contact.validation.emailRequired');
  } else if (email.length > EMAIL_MAX || !EMAIL_PATTERN.test(email)) {
    errors.email = t('home.contact.validation.emailInvalid');
  }

  if (!message) {
    errors.message = t('home.contact.validation.messageRequired');
  } else if (message.length < MESSAGE_MIN || message.length > MESSAGE_MAX) {
    errors.message = t('home.contact.validation.messageLength');
  }

  return errors;
}

/**
 * Contact inquiry form — frontend validation only.
 * Does not transmit, store, or fake-deliver personal data.
 * Prepared for future POST /api/v1/inquiries.
 */
export default function ContactForm() {
  const { t } = useTranslation();
  const formId = useId();
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const backendReady = false; /* Future: wire after PHP API is available */
  const canAttemptSubmit = import.meta.env.DEV || backendReady;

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

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors = validateFields(values, t);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus('');
      const first = nextErrors.name
        ? nameRef.current
        : nextErrors.email
          ? emailRef.current
          : messageRef.current;
      first?.focus();
      return;
    }

    if (!backendReady) {
      setStatus(t('home.contact.backendUnavailable'));
      return;
    }

    /* Future API hook — intentionally inactive in Phase 05 */
    setSubmitting(true);
    setSubmitting(false);
  };

  const nameId = `${formId}-name`;
  const emailId = `${formId}-email`;
  const messageId = `${formId}-message`;
  const statusId = `${formId}-status`;

  return (
    <form className="space-y-2.5" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-2.5 sm:grid-cols-2">
        <div>
          <label htmlFor={nameId} className="sr-only">
            {t('home.contact.name')}
          </label>
          <input
            ref={nameRef}
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            maxLength={NAME_MAX}
            placeholder={t('home.contact.name')}
            value={values.name}
            onChange={updateField('name')}
            className={`contact-input ${errors.name ? 'contact-input-error' : ''}`}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${nameId}-error` : undefined}
          />
          {errors.name ? (
            <p id={`${nameId}-error`} className="contact-error" role="alert">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={emailId} className="sr-only">
            {t('home.contact.email')}
          </label>
          <input
            ref={emailRef}
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            dir="ltr"
            maxLength={EMAIL_MAX}
            placeholder={t('home.contact.email')}
            value={values.email}
            onChange={updateField('email')}
            className={`contact-input ${errors.email ? 'contact-input-error' : ''}`}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${emailId}-error` : undefined}
          />
          {errors.email ? (
            <p id={`${emailId}-error`} className="contact-error" role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor={messageId} className="sr-only">
          {t('home.contact.message')}
        </label>
        <textarea
          ref={messageRef}
          id={messageId}
          name="message"
          rows={3}
          maxLength={MESSAGE_MAX}
          placeholder={t('home.contact.message')}
          value={values.message}
          onChange={updateField('message')}
          className={`contact-input contact-textarea ${errors.message ? 'contact-input-error' : ''}`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${messageId}-error` : undefined}
        />
        {errors.message ? (
          <p id={`${messageId}-error`} className="contact-error" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="btn-gold contact-submit w-full gap-2 !rounded-pill !py-2.5 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60"
        disabled={submitting || (!canAttemptSubmit && !import.meta.env.DEV)}
      >
        <Send className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
        <span>{t('home.contact.submit')}</span>
      </button>

      {status ? (
        <p id={statusId} className="text-center text-[0.72rem] leading-snug text-primary" role="status">
          {status}
        </p>
      ) : null}

      {!import.meta.env.DEV && !backendReady ? (
        <p className="text-center text-[0.68rem] text-body-text/80" role="note">
          {t('home.contact.backendUnavailable')}
        </p>
      ) : null}
    </form>
  );
}
