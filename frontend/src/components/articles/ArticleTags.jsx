import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../../config/siteConfig';

export default function ArticleTags({ tags = [] }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  if (tags.length === 0) return null;

  return (
    <section className="mx-auto mt-8 w-full max-w-[740px]" aria-label={t('articlesPage.tagsLabel')}>
      <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">{t('articlesPage.tagsLabel')}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li key={tag}>
            <Link
              to={`${buildLocalizedPath(locale, 'articles')}?tag=${encodeURIComponent(tag)}`}
              className="inline-flex min-h-9 items-center rounded-full border border-theme-border px-3 text-sm font-semibold text-heading outline-none hover:border-primary focus-visible:shadow-[var(--focus-ring)]"
            >
              {t(`articlesPage.tags.${tag}`)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
