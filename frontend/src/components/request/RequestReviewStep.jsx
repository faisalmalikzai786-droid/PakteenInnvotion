import { useId } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath, ROUTES } from '../../config/siteConfig';
import { BUDGET_OPTIONS, CONTACT_METHODS, TIMELINE_OPTIONS } from '../../data/serviceRequest';

function ReviewRow({ label, value }) {
  const { t } = useTranslation();
  return (
    <div className="request-review-row">
      <dt>{label}</dt>
      <dd>{value || t('serviceRequest.notProvided')}</dd>
    </div>
  );
}

function labelFor(options, id, t) {
  const match = options.find((item) => item.id === id);
  return match ? t(match.labelKey) : '';
}

export default function RequestReviewStep({ services, values, errors, onChange, onEdit }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const privacyId = useId();
  const selected = services.filter((service) => values.serviceIds.includes(service.id));
  const names = selected.map((service) => t(service.homeTitleKey || service.titleKey));
  if (values.customProject) names.push(t('serviceRequest.customTitle'));
  const timeline = values.timeline === 'custom' && values.customTimeline.trim()
    ? values.customTimeline.trim()
    : labelFor(TIMELINE_OPTIONS, values.timeline, t);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-bold text-heading">{t('serviceRequest.reviewTitle')}</h2>
        <p className="mt-1 text-sm leading-relaxed text-body-text">{t('serviceRequest.reviewHelp')}</p>
      </div>

      <div className="request-review">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-heading">{t('serviceRequest.steps.services')}</h3>
          <button type="button" className="request-text-button" onClick={() => onEdit(0)}>
            {t('serviceRequest.edit')}
          </button>
        </div>
        <p className="text-sm leading-relaxed text-body-text">
          {names.length > 0 ? names.join(', ') : t('serviceRequest.notProvided')}
        </p>
      </div>

      <div className="request-review">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-heading">{t('serviceRequest.steps.project')}</h3>
          <button type="button" className="request-text-button" onClick={() => onEdit(1)}>
            {t('serviceRequest.edit')}
          </button>
        </div>
        <dl>
          <ReviewRow label={t('serviceRequest.fields.projectTitle')} value={values.projectTitle.trim()} />
          <ReviewRow label={t('serviceRequest.fields.projectDescription')} value={values.projectDescription.trim()} />
          <ReviewRow label={t('serviceRequest.fields.website')} value={values.websiteUrl.trim()} />
          <ReviewRow label={t('serviceRequest.fields.budget')} value={labelFor(BUDGET_OPTIONS, values.budget, t)} />
          <ReviewRow label={t('serviceRequest.fields.timeline')} value={timeline} />
          <ReviewRow
            label={t('serviceRequest.fields.attachments')}
            value={values.attachments.map((file) => file.name).join(', ')}
          />
        </dl>
      </div>

      <div className="request-review">
        <div className="mb-2 flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-heading">{t('serviceRequest.steps.contact')}</h3>
          <button type="button" className="request-text-button" onClick={() => onEdit(2)}>
            {t('serviceRequest.edit')}
          </button>
        </div>
        <dl>
          <ReviewRow label={t('serviceRequest.fields.fullName')} value={values.fullName.trim()} />
          <ReviewRow label={t('serviceRequest.fields.company')} value={values.company.trim()} />
          <ReviewRow label={t('serviceRequest.fields.email')} value={values.email.trim()} />
          <ReviewRow label={t('serviceRequest.fields.phone')} value={values.phone.trim()} />
          <ReviewRow label={t('serviceRequest.fields.country')} value={values.country.trim()} />
          <ReviewRow
            label={t('serviceRequest.fields.method')}
            value={labelFor(CONTACT_METHODS, values.contactMethod, t)}
          />
          <ReviewRow label={t('serviceRequest.fields.message')} value={values.message.trim()} />
        </dl>
      </div>

      <div>
        <label className="request-check" htmlFor={privacyId}>
          <input
            id={privacyId}
            type="checkbox"
            checked={values.privacyAccepted}
            onChange={(event) => onChange('privacyAccepted', event.target.checked)}
          />
          <span>
            {t('serviceRequest.privacyLead')}{' '}
            <Link to={buildLocalizedPath(locale, ROUTES.privacy)} className="request-text-button">
              {t('serviceRequest.privacyLink')}
            </Link>
          </span>
        </label>
        {errors.privacyAccepted ? (
          <p className="request-error" role="alert">
            {t(errors.privacyAccepted)}
          </p>
        ) : null}
      </div>
    </div>
  );
}
