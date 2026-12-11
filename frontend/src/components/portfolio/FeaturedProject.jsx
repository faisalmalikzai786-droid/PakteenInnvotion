import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { buildLocalizedPath } from '../../config/siteConfig';
import { getApprovedFeaturedProject } from '../../data/projects';

export default function FeaturedProject() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const project = getApprovedFeaturedProject();
  if (!project) return null;

  const title = t(project.titleKey);

  return (
    <section className="about-band bg-surface" aria-labelledby="featured-project-title">
      <div className="container-hero">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="overflow-hidden rounded-2xl border border-theme-border bg-background">
            <img
              src={project.image}
              alt={t(project.imageAltKey)}
              width="660"
              height="400"
              className="h-auto w-full object-contain"
              decoding="async"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-cyan">
              {t(project.categoryKey)}
            </p>
            <h2 id="featured-project-title" className="mt-2 text-2xl font-bold text-heading sm:text-3xl">
              {title}
            </h2>
            {project.shortDescriptionKey ? (
              <p className="mt-3 text-sm leading-relaxed text-body-text sm:text-base">
                {t(project.shortDescriptionKey)}
              </p>
            ) : null}
            <Link
              to={buildLocalizedPath(locale, `projects/${project.slug}`)}
              className="btn-gold mt-5 min-h-11 w-fit"
            >
              <span>{t('portfolioPage.viewCaseStudy')}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
