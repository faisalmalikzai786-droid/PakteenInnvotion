import { useId } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SectionHeading from '../common/SectionHeading';
import { PROJECTS } from '../../data/projects';
import { buildLocalizedPath } from '../../config/siteConfig';

export default function RelatedProjects({ projectIds = [] }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const headingId = useId();
  const projects = PROJECTS.filter(
    (project) => projectIds.includes(project.id)
      && project.status === 'published'
      && project.isPlaceholder !== true,
  );
  if (projects.length === 0) return null;

  return (
    <section className="about-band bg-surface" aria-labelledby={headingId}>
      <div className="container-hero">
        <SectionHeading id={headingId}>{t('servicesPage.projectsHeading')}</SectionHeading>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id}>
              <Link
                to={buildLocalizedPath(locale, `projects/${project.slug}`)}
                className="about-card block h-full outline-none focus-visible:shadow-[var(--focus-ring)]"
              >
                <img
                  src={project.image}
                  alt={t(project.imageAltKey)}
                  className="h-36 w-full rounded-xl object-cover"
                  width="320"
                  height="144"
                  loading="lazy"
                  decoding="async"
                />
                <h3 className="mt-3 text-base font-bold text-heading">{t(project.titleKey)}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
