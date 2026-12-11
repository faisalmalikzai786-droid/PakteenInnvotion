import { useTranslation } from 'react-i18next';
import ContentNotice from '../about/ContentNotice';
import PortfolioBreadcrumb from './PortfolioBreadcrumb';

export default function ProjectDetailHero({ project }) {
  const { t } = useTranslation();
  const title = t(project.titleKey);

  return (
    <section className="relative overflow-hidden bg-background" aria-labelledby="project-detail-title">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'var(--theme-hero-atmosphere)' }}
        aria-hidden="true"
      />
      <div className="container-hero relative py-8 sm:py-10 lg:py-12">
        <PortfolioBreadcrumb currentLabel={title} />
        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-cyan">
              {t(project.categoryKey)}
            </p>
            <h1
              id="project-detail-title"
              className="mt-2 max-w-3xl text-[clamp(1.7rem,1.2vw+1.25rem,2.45rem)] font-bold leading-tight text-heading"
            >
              {title}
            </h1>
            {project.shortDescriptionKey ? (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body-text sm:text-base">
                {t(project.shortDescriptionKey)}
              </p>
            ) : null}
            {project.isPlaceholder ? (
              <ContentNotice messageKey="portfolioPage.detailPlaceholderNotice" />
            ) : null}
          </div>
          <div className="overflow-hidden rounded-2xl border border-theme-border bg-surface">
            <img
              src={project.image}
              alt={t(project.imageAltKey)}
              width="660"
              height="400"
              className="h-auto w-full object-contain"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
