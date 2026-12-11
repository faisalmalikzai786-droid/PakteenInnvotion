import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { buildLocalizedPath } from '../../config/siteConfig';
import { collectBodyText, estimateReadingMinutes, getApprovedFeaturedArticle } from '../../data/articles';

export default function FeaturedArticle() {
  const { t } = useTranslation();
  const { locale } = useParams();
  const article = getApprovedFeaturedArticle();
  if (!article) return null;

  const title = t(article.titleKey);
  const minutes = estimateReadingMinutes(collectBodyText(article, t));

  return (
    <section className="about-band bg-surface" aria-labelledby="featured-article-title">
      <div className="container-hero grid items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="overflow-hidden rounded-2xl border border-theme-border bg-background">
          <img
            src={article.coverImage}
            alt={t(article.coverImageAltKey)}
            width="1200"
            height="750"
            className="h-auto w-full object-contain"
            decoding="async"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary dark:text-cyan">
            {t(`articlesPage.categories.${article.categoryId}`)}
          </p>
          <h2 id="featured-article-title" className="mt-2 text-2xl font-bold text-heading sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-body-text sm:text-base">{t(article.excerptKey)}</p>
          {minutes > 0 ? (
            <p className="mt-3 text-xs font-medium text-muted">
              {t('articlesPage.readingTime', { count: minutes })}
            </p>
          ) : null}
          <Link
            to={buildLocalizedPath(locale, `articles/${article.slug}`)}
            className="btn-gold mt-5 min-h-11 w-fit"
          >
            <span>{t('articlesPage.readArticle')}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
