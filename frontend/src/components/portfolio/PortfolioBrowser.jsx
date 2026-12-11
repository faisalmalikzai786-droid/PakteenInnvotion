import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ContentNotice from '../about/ContentNotice';
import { getCategoryIds, getPortfolioProjects } from '../../data/projects';
import PortfolioProjectCard from './PortfolioProjectCard';

const PAGE_SIZE = 4;
const STORAGE_KEY = 'pakteen-portfolio-category';

function readStoredCategory(validIds) {
  if (typeof sessionStorage === 'undefined') return 'all';
  const stored = sessionStorage.getItem(STORAGE_KEY);
  if (stored && (stored === 'all' || validIds.includes(stored))) return stored;
  return 'all';
}

export default function PortfolioBrowser() {
  const { t } = useTranslation();
  const projects = useMemo(() => getPortfolioProjects(), []);
  const categoryIds = useMemo(() => getCategoryIds(projects), [projects]);
  const [category, setCategory] = useState(() => readStoredCategory(categoryIds));
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const hasPlaceholders = projects.some((project) => project.isPlaceholder);

  const filtered = category === 'all'
    ? projects
    : projects.filter((project) => project.categoryId === category);
  const visible = filtered.slice(0, visibleCount);
  const canLoadMore = visible.length < filtered.length;

  const selectCategory = (next) => {
    setCategory(next);
    setVisibleCount(PAGE_SIZE);
    try {
      sessionStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* Storage can be unavailable. The current view still updates. */
    }
  };

  return (
    <section className="about-band bg-background" aria-labelledby="portfolio-grid-title">
      <div className="container-hero">
        <h2 id="portfolio-grid-title" className="text-[clamp(1.5rem,1.2vw+1.1rem,2.15rem)] font-bold text-heading">
          {t('nav.portfolio')}
        </h2>
        {hasPlaceholders ? <ContentNotice messageKey="portfolioPage.placeholderNotice" /> : null}

        {projects.length === 0 ? (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-body-text sm:text-base">
            {t('portfolioPage.emptyCatalog')}
          </p>
        ) : (
          <>
            <div
              className="no-scrollbar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1"
              role="group"
              aria-label={t('portfolioPage.filterLabel')}
            >
              <FilterButton
                pressed={category === 'all'}
                onClick={() => selectCategory('all')}
              >
                {t('portfolioPage.filterAll')}
              </FilterButton>
              {categoryIds.map((id) => (
                <FilterButton
                  key={id}
                  pressed={category === id}
                  onClick={() => selectCategory(id)}
                >
                  {t(`home.portfolio.categories.${id}`)}
                </FilterButton>
              ))}
            </div>

            {visible.length === 0 ? (
              <p className="mt-6 text-sm text-body-text" role="status">
                {t('portfolioPage.emptyFilter')}
              </p>
            ) : (
              <ul className="portfolio-listing-grid mt-6">
                {visible.map((project) => (
                  <li key={project.id} className="min-w-0">
                    <PortfolioProjectCard
                      project={project}
                      featured={project.featured && project.isPlaceholder !== true && project.status === 'published'}
                    />
                  </li>
                ))}
              </ul>
            )}

            {canLoadMore ? (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  className="btn-gold min-h-11"
                  onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                >
                  {t('portfolioPage.loadMore')}
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}

function FilterButton({ pressed, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={[
        'shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors duration-300',
        'outline-none focus-visible:shadow-[var(--focus-ring)]',
        pressed
          ? 'border-primary bg-primary text-white'
          : 'border-theme-border bg-surface text-heading hover:border-primary',
      ].join(' ')}
    >
      {children}
    </button>
  );
}
