import { useTranslation } from 'react-i18next';
import SectionLabel from '../common/SectionLabel';
import ContentNotice from '../about/ContentNotice';
import ArticlesBreadcrumb from './ArticlesBreadcrumb';

export default function ArticlesHero() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-background" aria-labelledby="articles-page-title">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: 'var(--theme-hero-atmosphere)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_12%_20%,rgba(0,73,253,0.08)_0%,transparent_46%),radial-gradient(ellipse_at_88%_80%,rgba(2,197,253,0.08)_0%,transparent_42%)]"
        aria-hidden="true"
      />
      <div className="container-hero relative py-8 sm:py-9 lg:py-10">
        <ArticlesBreadcrumb />
        <SectionLabel className="mt-4 !px-3.5 !py-1 !text-[0.7rem] sm:!text-xs">
          {t('articlesPage.heroLabel')}
        </SectionLabel>
        <h1
          id="articles-page-title"
          className="mt-3 max-w-3xl text-[clamp(1.7rem,1.2vw+1.25rem,2.45rem)] font-bold leading-tight text-heading"
        >
          {t('articlesPage.heroHeadline')}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-body-text sm:text-base">
          {t('articlesPage.heroIntro')}
        </p>
        <ContentNotice messageKey="articlesPage.proposedNotice" />
      </div>
    </section>
  );
}
