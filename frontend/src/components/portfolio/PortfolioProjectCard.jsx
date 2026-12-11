import { ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../../config/siteConfig';

export default function PortfolioProjectCard({ project, featured = false }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const title = t(project.titleKey);
  const href = buildLocalizedPath(locale, `projects/${project.slug}`);
  const summary = project.shortDescriptionKey
    ? t(project.shortDescriptionKey)
    : t('home.portfolio.placeholderLabel');

  return (
    <article className={`portfolio-listing-card h-full ${featured ? 'is-featured' : ''}`}>
      <Link
        to={href}
        className="flex h-full flex-col overflow-hidden rounded-2xl outline-none focus-visible:shadow-[var(--focus-ring)]"
        aria-label={t('home.portfolio.viewProject', { project: title })}
      >
        <div className="portfolio-listing-media">
          <img
            src={project.image}
            alt={t(project.imageAltKey)}
            width="660"
            height="400"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-cyan">
            {t(project.categoryKey)}
          </p>
          <h3 className="mt-1.5 text-lg font-bold leading-snug text-heading">{title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-body-text">{summary}</p>
          {project.technologies?.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {project.technologies.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-theme-border px-2 py-0.5 text-xs text-body-text"
                >
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary dark:text-cyan">
            {t('portfolioPage.viewProject')}
            <ChevronRight className="portfolio-listing-arrow h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
