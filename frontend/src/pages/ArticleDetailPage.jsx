import { useMemo, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ArticlesBreadcrumb from '../components/articles/ArticlesBreadcrumb';
import ArticleContent from '../components/articles/ArticleContent';
import ArticleShare from '../components/articles/ArticleShare';
import ArticleTags from '../components/articles/ArticleTags';
import AuthorProfile from '../components/articles/AuthorProfile';
import ReadingProgress from '../components/articles/ReadingProgress';
import TableOfContents from '../components/articles/TableOfContents';
import ArticleCard from '../components/articles/ArticleCard';
import ArticlesCTA from '../components/articles/ArticlesCTA';
import ContentNotice from '../components/about/ContentNotice';
import NotFoundPage from './NotFoundPage';
import { buildLocalizedPath } from '../config/siteConfig';
import { getActiveServices } from '../data/services';
import {
  buildArticleJsonLd,
  collectBodyText,
  estimateReadingMinutes,
  getArticleBySlug,
  getRelatedArticles,
  isPublicArticle,
} from '../data/articles';
import { useArticleMeta } from '../hooks/useArticleMeta';

export default function ArticleDetailPage() {
  const { t } = useTranslation();
  const { locale, slug } = useParams();
  const article = getArticleBySlug(slug);
  const contentRef = useRef(null);
  const title = article ? t(article.titleKey) : '';
  const description = article ? t(article.seoDescriptionKey || article.excerptKey) : '';
  const publicArticle = isPublicArticle(article);
  const path = article ? `/${locale}/articles/${article.slug}` : '';
  const jsonLd = useMemo(() => {
    if (!article || !publicArticle || typeof window === 'undefined') return null;
    const origin = window.location.origin;
    return buildArticleJsonLd(article, {
      headline: title,
      description,
      url: `${origin}${path}`,
      locale,
      breadcrumbs: [
        { name: t('nav.home'), url: `${origin}/${locale}` },
        { name: t('nav.articles'), url: `${origin}/${locale}/articles` },
        { name: title, url: `${origin}${path}` },
      ],
    });
  }, [article, publicArticle, title, description, path, locale, t]);

  useArticleMeta({
    title: article ? t('articlesPage.detailMetaTitle', { title }) : t('notFound.title'),
    description: article ? description : t('notFound.body'),
    indexable: publicArticle,
    path,
    image: article?.socialImage || article?.coverImage,
    jsonLd,
  });

  if (!article) return <NotFoundPage />;

  const minutes = estimateReadingMinutes(collectBodyText(article, t));
  const related = getRelatedArticles(article, 3);
  const services = (article.relatedServiceIds || [])
    .map((id) => getActiveServices().find((service) => service.id === id || service.slug === id))
    .filter(Boolean);
  const published = formatDate(article.publishedAt, locale);
  const updated = formatDate(article.updatedAt, locale);

  return (
    <article className="article-detail-page">
      <ReadingProgress targetRef={contentRef} />
      <header className="relative overflow-hidden bg-background">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: 'var(--theme-hero-atmosphere)' }}
          aria-hidden="true"
        />
        <div className="container-hero relative py-8 sm:py-10">
          <ArticlesBreadcrumb currentLabel={title} />
          <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-primary dark:text-cyan">
            {t(`articlesPage.categories.${article.categoryId}`)}
          </p>
          <h1 className="mt-2 max-w-[740px] text-[clamp(1.8rem,1.4vw+1.2rem,2.7rem)] font-bold leading-tight text-heading">
            {title}
          </h1>
          <p className="mt-3 max-w-[740px] text-sm leading-relaxed text-body-text sm:text-base">
            {t(article.excerptKey)}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-muted">
            {minutes > 0 ? <span>{t('articlesPage.readingTime', { count: minutes })}</span> : null}
            {published ? <span>{t('articlesPage.published', { date: published })}</span> : null}
            {updated ? <span>{t('articlesPage.updated', { date: updated })}</span> : null}
          </div>
          {article.isPlaceholder ? <ContentNotice messageKey="articlesPage.detailPlaceholderNotice" /> : null}
          <ArticleShare />
        </div>
      </header>

      <div className="container-hero py-8 sm:py-10">
        <img
          src={article.coverImage}
          alt={t(article.coverImageAltKey)}
          width="1200"
          height="750"
          className="mx-auto mb-8 h-auto w-full max-w-[740px] rounded-2xl border border-theme-border bg-surface object-contain lg:max-w-none"
          decoding="async"
        />
        <div className="article-layout grid items-start gap-8 xl:grid-cols-[15rem_minmax(0,740px)] xl:justify-center">
          <TableOfContents article={article} />
          <ArticleContent article={article} contentRef={contentRef} />
        </div>
        <ArticleTags tags={article.tags} />
      </div>

      <AuthorProfile author={null} />

      {related.length > 0 ? (
        <section className="about-band bg-surface" aria-labelledby="related-articles-title">
          <div className="container-hero">
            <h2 id="related-articles-title" className="text-2xl font-bold text-heading">
              {t('articlesPage.relatedArticles')}
            </h2>
            <ul className="article-grid mt-5">
              {related.map((item) => (
                <li key={item.id}>
                  <ArticleCard article={item} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {services.length > 0 ? (
        <section className="about-band bg-background" aria-labelledby="related-services-title">
          <div className="container-hero">
            <h2 id="related-services-title" className="text-2xl font-bold text-heading">
              {t('articlesPage.relatedServices')}
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={buildLocalizedPath(locale, `services/${service.slug}`)}
                    className="about-card block font-semibold text-heading outline-none focus-visible:shadow-[var(--focus-ring)]"
                  >
                    {t(service.titleKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <ArticlesCTA />
    </article>
  );
}

function formatDate(value, locale) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'long', day: 'numeric' }).format(date);
}
