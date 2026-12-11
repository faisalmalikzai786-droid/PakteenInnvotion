import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { buildLocalizedPath } from '../../config/siteConfig';
import { getProjectNeighbors } from '../../data/projects';

export default function ProjectNavigation({ project }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const { previous, next } = getProjectNeighbors(project);
  const listingHref = buildLocalizedPath(locale, 'projects');

  return (
    <nav className="about-band bg-background" aria-label={t('portfolioPage.back')}>
      <div className="container-hero grid gap-3 sm:grid-cols-3">
        {previous ? (
          <Link
            to={buildLocalizedPath(locale, `projects/${previous.slug}`)}
            className="about-card inline-flex items-center gap-2 font-semibold text-heading outline-none focus-visible:shadow-[var(--focus-ring)]"
          >
            <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>
              <span className="block text-xs font-medium text-primary dark:text-cyan">
                {t('portfolioPage.previous')}
              </span>
              {t(previous.titleKey)}
            </span>
          </Link>
        ) : (
          <span />
        )}
        <Link
          to={listingHref}
          className="inline-flex min-h-11 items-center justify-center text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:shadow-[var(--focus-ring)] dark:text-cyan"
        >
          {t('portfolioPage.back')}
        </Link>
        {next ? (
          <Link
            to={buildLocalizedPath(locale, `projects/${next.slug}`)}
            className="about-card inline-flex items-center justify-end gap-2 text-end font-semibold text-heading outline-none focus-visible:shadow-[var(--focus-ring)]"
          >
            <span>
              <span className="block text-xs font-medium text-primary dark:text-cyan">
                {t('portfolioPage.next')}
              </span>
              {t(next.titleKey)}
            </span>
            <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        ) : (
          <span />
        )}
      </div>
    </nav>
  );
}
