import { ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../../config/siteConfig';

/**
 * Image-focused portfolio preview card.
 * Overlay appears on hover/focus without changing card height.
 */
export default function ProjectCard({ project, imageSrc }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const title = t(project.titleKey);
  const category = t(project.categoryKey);
  const alt = t(project.imageAltKey);
  const href = buildLocalizedPath(locale, `projects/${project.slug}`);

  return (
    <Link
      to={href}
      className="project-card group relative block overflow-hidden rounded-[10px] outline-none focus-visible:shadow-[var(--focus-ring)]"
      aria-label={t('home.portfolio.viewProject', { project: title })}
    >
      <div className="project-card-image relative w-full overflow-hidden rounded-[10px]">
        <img
          src={imageSrc || project.image}
          alt={alt}
          width={660}
          height={400}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[400ms] ease-out motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04]"
          draggable={false}
        />
        {project.isPlaceholder ? (
          <span className="absolute start-2 top-2 z-[1] max-w-[90%] rounded-full bg-[#151A21]/80 px-2 py-0.5 text-[0.58rem] font-medium leading-snug text-white">
            {t('home.portfolio.placeholderLabel')}
          </span>
        ) : null}

        <div
          className="project-card-overlay pointer-events-none absolute inset-0 flex flex-col justify-end p-2.5 opacity-0 transition-opacity duration-[220ms] ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none sm:p-3"
          aria-hidden="true"
        >
          <p className="mb-0.5 text-[0.62rem] font-medium uppercase tracking-wide text-cyan">
            {category}
          </p>
          <div className="flex items-end justify-between gap-2">
            <p className="text-[0.72rem] font-semibold leading-snug text-white sm:text-[0.78rem]">
              {title}
            </p>
            <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary text-white">
              <ChevronRight className="h-2.5 w-2.5" strokeWidth={2.75} />
            </span>
          </div>
          {project.isPlaceholder ? (
            <p className="mt-1 text-[0.58rem] font-medium text-white/80">
              {t('home.portfolio.placeholderLabel')}
            </p>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
