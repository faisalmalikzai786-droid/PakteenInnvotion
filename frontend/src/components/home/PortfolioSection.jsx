import { useId } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionLabel from '../common/SectionLabel';
import SectionHeading from '../common/SectionHeading';
import ProjectCard from '../common/ProjectCard';
import PortfolioDecor from './PortfolioDecor';
import { getHomepageProjects } from '../../data/projects';
import { getHomepageProjectImage } from '../../config/homepageMedia';
import { buildLocalizedPath } from '../../config/siteConfig';
import { useLocaleDirection } from '../../hooks/useLocaleDirection';

/**
 * H06 — Portfolio showcase.
 * Five image-focused previews; physical L→R order forced via dir="ltr"
 * so photographs are never mirrored or reordered by document direction.
 */
export default function PortfolioSection() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const dir = useLocaleDirection();
  const headingId = useId();
  const projects = getHomepageProjects();
  const viewAllHref = buildLocalizedPath(locale, 'projects');
  const ArrowIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;

  return (
    <section
      id="portfolio"
      className="portfolio-section relative overflow-hidden bg-background pb-5 pt-4 sm:pb-6 sm:pt-5 lg:pb-7 lg:pt-6"
      style={{ backgroundImage: 'var(--theme-section-gradient)' }}
      aria-labelledby={headingId}
    >
      <PortfolioDecor />

      <div className="container-hero relative">
        <div className="relative">
          <div className="mx-auto max-w-3xl text-center">
            <SectionLabel className="!min-h-[1.35rem] !px-3.5 !py-1 !text-[0.65rem] sm:!text-[0.7rem]">
              {t('home.portfolio.label')}
            </SectionLabel>

            <SectionHeading
              id={headingId}
              className="mt-2.5 text-balance text-[clamp(1.7rem,2vw+1rem,2.6rem)] sm:mt-3"
            >
              {t('home.portfolio.heading')}
            </SectionHeading>
            <p className="mt-3 text-sm leading-relaxed text-body-text sm:text-base">
              {t('home.portfolio.description')}
            </p>
            <Link
              to={viewAllHref}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 transition-colors hover:text-cyan dark:text-cyan"
            >
              <span>{t('home.portfolio.viewAll')}</span>
              <ArrowIcon className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {projects.length === 0 ? (
          <p className="mt-6 text-center text-sm text-body-text">{t('home.portfolio.emptyState')}</p>
        ) : (
          <ul className="portfolio-grid mt-5 list-none p-0 sm:mt-6" dir="ltr">
            {projects.map((project) => (
              <li key={project.id} className="min-w-0">
                <ProjectCard project={project} imageSrc={getHomepageProjectImage(project)} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
