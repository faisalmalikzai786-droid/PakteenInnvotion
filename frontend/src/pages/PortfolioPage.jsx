import { useTranslation } from 'react-i18next';
import PortfolioHero from '../components/portfolio/PortfolioHero';
import FeaturedProject from '../components/portfolio/FeaturedProject';
import PortfolioBrowser from '../components/portfolio/PortfolioBrowser';
import ServiceCTA from '../components/services/ServiceCTA';
import { usePageMeta } from '../hooks/usePageMeta';

export default function PortfolioPage() {
  const { t } = useTranslation();
  usePageMeta({
    title: t('portfolioPage.metaTitle'),
    description: t('portfolioPage.metaDescription'),
  });

  return (
    <article className="portfolio-page">
      <PortfolioHero />
      <FeaturedProject />
      <PortfolioBrowser />
      <ServiceCTA
        headingKey="portfolioPage.ctaHeadline"
        bodyKey="portfolioPage.ctaSupport"
        buttonKey="portfolioPage.startProject"
      />
    </article>
  );
}
