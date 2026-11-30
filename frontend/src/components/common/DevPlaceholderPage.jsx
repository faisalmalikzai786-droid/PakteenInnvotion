import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { buildLocalizedPath } from '../../config/siteConfig';

export default function DevPlaceholderPage({ pageKey }) {
  const { t } = useTranslation();
  const { locale } = useParams();
  const pageName = t(`pages.${pageKey}`);

  return (
    <section className="container-site flex min-h-[50vh] flex-col items-center justify-center py-16 text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-bright-blue">
        {t('common.devContentNotice')}
      </p>
      <h1 className="mb-3 text-2xl font-bold text-heading sm:text-3xl">
        {t('placeholder.title', { page: pageName })}
      </h1>
      <p className="mb-8 max-w-xl text-body-text">{t('placeholder.body')}</p>
      <Link to={buildLocalizedPath(locale)} className="btn-gold">
        {t('common.backHome')}
      </Link>
    </section>
  );
}
