import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { buildLocalizedPath } from '../config/siteConfig';

export default function NotFoundPage() {
  const { t } = useTranslation();
  const { locale } = useParams();

  return (
    <section className="container-site flex min-h-[50vh] flex-col items-center justify-center py-16 text-center">
      <h1 className="mb-3 text-3xl font-bold text-navy">{t('notFound.title')}</h1>
      <p className="mb-8 max-w-md text-body-text">{t('notFound.body')}</p>
      <Link to={buildLocalizedPath(locale)} className="btn-gold">
        {t('notFound.cta')}
      </Link>
    </section>
  );
}
