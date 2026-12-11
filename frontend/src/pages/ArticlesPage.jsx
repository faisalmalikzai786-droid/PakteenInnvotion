import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ArticlesHero from '../components/articles/ArticlesHero';
import FeaturedArticle from '../components/articles/FeaturedArticle';
import ArticlesBrowser from '../components/articles/ArticlesBrowser';
import ArticlesCTA from '../components/articles/ArticlesCTA';
import { getPublicArticles } from '../data/articles';
import { useArticleMeta } from '../hooks/useArticleMeta';

export default function ArticlesPage() {
  const { t } = useTranslation();
  const { locale } = useParams();
  useArticleMeta({
    title: t('articlesPage.metaTitle'),
    description: t('articlesPage.metaDescription'),
    indexable: getPublicArticles().length > 0,
    path: `/${locale}/articles`,
  });

  return (
    <div className="articles-page">
      <ArticlesHero />
      <FeaturedArticle />
      <ArticlesBrowser />
      <ArticlesCTA />
    </div>
  );
}
