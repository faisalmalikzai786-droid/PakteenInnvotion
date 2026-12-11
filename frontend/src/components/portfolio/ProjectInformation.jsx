import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { getServiceBySlug } from '../../data/services';

export default function ProjectInformation({ project }) {
  const { t } = useTranslation();
  const headingId = useId();
  const services = (project.serviceIds || [])
    .map((id) => getServiceBySlug(id))
    .filter(Boolean);

  const rows = [
    project.clientName ? ['client', project.clientName] : null,
    project.industry ? ['industry', project.industry] : null,
    project.categoryKey ? ['category', t(project.categoryKey)] : null,
    project.completionDate ? ['completed', project.completionDate] : null,
    project.duration ? ['duration', project.duration] : null,
    services.length
      ? ['services', services.map((service) => t(service.titleKey)).join(', ')]
      : null,
    project.technologies?.length ? ['technologies', project.technologies.join(', ')] : null,
    project.projectUrl ? ['website', project.projectUrl] : null,
  ].filter(Boolean);

  const approvedRows = project.isPlaceholder
    ? rows.filter(([key]) => key !== 'category')
    : rows;

  if (approvedRows.length === 0) return null;

  return (
    <section className="about-band bg-surface" aria-labelledby={headingId}>
      <div className="container-hero">
        <h2 id={headingId} className="text-2xl font-bold text-heading">
          {t('portfolioPage.infoHeading')}
        </h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2">
          {approvedRows.map(([key, value]) => (
            <div key={key} className="about-card">
              <dt className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-cyan">
                {t(`portfolioPage.${key}`)}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-heading">
                {key === 'website' ? (
                  <a
                    href={value}
                    className="underline-offset-4 hover:underline focus-visible:shadow-[var(--focus-ring)]"
                    rel="noopener noreferrer"
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
