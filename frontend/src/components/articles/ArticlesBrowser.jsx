import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, X } from 'lucide-react';
import ContentNotice from '../about/ContentNotice';
import { getCategoryIds, getVisibleArticles } from '../../data/articles';
import ArticleCard from './ArticleCard';

const PAGE_SIZE = 4;

function normalize(value) {
  return String(value || '').normalize('NFC').toLocaleLowerCase().trim();
}

export default function ArticlesBrowser() {
  const { t } = useTranslation();
  const [params, setParams] = useSearchParams();
  const articles = useMemo(() => getVisibleArticles(), []);
  const categoryIds = useMemo(() => getCategoryIds(articles), [articles]);
  const requestedCategory = params.get('category') || 'all';
  const category = requestedCategory === 'all' || categoryIds.includes(requestedCategory)
    ? requestedCategory
    : 'all';
  const query = params.get('q') || '';
  const tag = params.get('tag') || '';
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const hasPlaceholders = articles.some((article) => article.isPlaceholder);

  const filtered = articles.filter((article) => {
    if (category !== 'all' && article.categoryId !== category) return false;
    if (tag && !(article.tags || []).includes(tag)) return false;
    if (!normalize(query)) return true;
    const haystack = normalize([
      t(article.titleKey),
      t(article.excerptKey),
      ...(article.tags || []).map((item) => t(`articlesPage.tags.${item}`)),
    ].join(' '));
    return haystack.includes(normalize(query));
  });
  const visible = filtered.slice(0, visibleCount);
  const canLoadMore = visible.length < filtered.length;

  const updateParams = (changes) => {
    setVisibleCount(PAGE_SIZE);
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([key, value]) => {
      if (!value || value === 'all') next.delete(key);
      else next.set(key, value);
    });
    setParams(next, { replace: true });
  };

  return (
    <section className="about-band bg-background" aria-labelledby="articles-grid-title">
      <div className="container-hero">
        <h2 id="articles-grid-title" className="text-[clamp(1.5rem,1.2vw+1.1rem,2.15rem)] font-bold text-heading">
          {t('nav.articles')}
        </h2>
        {hasPlaceholders ? <ContentNotice messageKey="articlesPage.placeholderNotice" /> : null}

        {articles.length === 0 ? (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-body-text sm:text-base">
            {t('articlesPage.emptyCatalog')}
          </p>
        ) : (
          <>
            <form className="mt-4 max-w-xl" role="search" onSubmit={(event) => event.preventDefault()}>
              <label htmlFor="article-search" className="mb-1.5 block text-sm font-semibold text-heading">
                {t('articlesPage.searchLabel')}
              </label>
              <div className="flex items-center gap-2 rounded-full border border-theme-border bg-surface px-3">
                <Search className="h-4 w-4 shrink-0 text-theme-icon" aria-hidden="true" />
                <input
                  id="article-search"
                  type="search"
                  value={query}
                  onChange={(event) => updateParams({ q: event.target.value })}
                  placeholder={t('articlesPage.searchPlaceholder')}
                  className="min-h-11 w-full bg-transparent text-sm text-heading outline-none"
                />
                {query ? (
                  <button
                    type="button"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-heading outline-none focus-visible:shadow-[var(--focus-ring)]"
                    onClick={() => updateParams({ q: '' })}
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">{t('articlesPage.searchClear')}</span>
                  </button>
                ) : null}
              </div>
            </form>

            <div
              className="no-scrollbar -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1"
              role="group"
              aria-label={t('articlesPage.filterLabel')}
            >
              <FilterButton pressed={category === 'all'} onClick={() => updateParams({ category: 'all' })}>
                {t('articlesPage.filterAll')}
              </FilterButton>
              {categoryIds.map((id) => (
                <FilterButton
                  key={id}
                  pressed={category === id}
                  onClick={() => updateParams({ category: id })}
                >
                  {t(`articlesPage.categories.${id}`)}
                </FilterButton>
              ))}
            </div>

            {tag ? (
              <p className="mt-3 text-sm text-body-text">
                <button
                  type="button"
                  className="font-semibold text-primary underline-offset-4 hover:underline dark:text-cyan"
                  onClick={() => updateParams({ tag: '' })}
                >
                  {t('articlesPage.clearTag', { tag: t(`articlesPage.tags.${tag}`) })}
                </button>
              </p>
            ) : null}

            {visible.length === 0 ? (
              <p className="mt-6 text-sm text-body-text" role="status">
                {t('articlesPage.emptySearch')}
              </p>
            ) : (
              <ul className="article-grid mt-6">
                {visible.map((article) => (
                  <li key={article.id} className="min-w-0">
                    <ArticleCard article={article} />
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
                  {t('articlesPage.loadMore')}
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
