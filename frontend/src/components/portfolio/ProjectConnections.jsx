import { useId } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../../config/siteConfig';
import { getServiceBySlug } from '../../data/services';
import { getPublicRelatedProjects } from '../../data/projects';
import PortfolioProjectCard from './PortfolioProjectCard';

export default function ProjectConnections({ project }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const servicesId = useId();
  const projectsId = useId();
  const services = (project.serviceIds || [])
    .map((id) => getServiceBySlug(id))
    .filter(Boolean);
  const related = getPublicRelatedProjects(project, 3);

  return (
    <>
      {services.length > 0 ? (
        <section className="about-band bg-background" aria-labelledby={servicesId}>
          <div className="container-hero">
            <h2 id={servicesId} className="text-2xl font-bold text-heading">
              {t('portfolioPage.relatedServices')}
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={buildLocalizedPath(locale, `services/${service.slug}`)}
                    className="about-card block h-full font-semibold text-heading outline-none hover:text-primary focus-visible:shadow-[var(--focus-ring)]"
                  >
                    {t(service.titleKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      {related.length > 0 ? (
        <section className="about-band bg-surface" aria-labelledby={projectsId}>
          <div className="container-hero">
            <h2 id={projectsId} className="text-2xl font-bold text-heading">
              {t('portfolioPage.relatedProjects')}
            </h2>
            <ul className="portfolio-listing-grid mt-5">
              {related.map((item) => (
                <li key={item.id}>
                  <PortfolioProjectCard project={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
