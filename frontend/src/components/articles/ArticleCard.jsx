import { ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../../config/siteConfig';
import { collectBodyText, estimateReadingMinutes } from '../../data/articles';

export default function ArticleCard({ article }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const title = t(article.titleKey);
  const minutes = estimateReadingMinutes(collectBodyText(article, t));
  const href = buildLocalizedPath(locale, `articles/${article.slug}`);

  return (
    <article className="article-card h-full">
      <Link
        to={href}
        className="flex h-full flex-col overflow-hidden rounded-2xl outline-none focus-visible:shadow-[var(--focus-ring)]"
        aria-label={t('articlesPage.readNamed', { title })}
      >
        <div className="article-card-media">
          <img
            src={article.coverImage}
            alt={t(article.coverImageAltKey)}
            width="1200"
            height="750"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-cyan">
            {t(`articlesPage.categories.${article.categoryId}`)}
          </p>
          <h3 className="mt-1.5 text-lg font-bold leading-snug text-heading">{title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-body-text">{t(article.excerptKey)}</p>
          {minutes > 0 ? (
            <p className="mt-3 text-xs font-medium text-muted">
              {t('articlesPage.readingTime', { count: minutes })}
            </p>
          ) : null}
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary dark:text-cyan">
            {t('articlesPage.readArticle')}
            <ChevronRight className="article-card-arrow h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
