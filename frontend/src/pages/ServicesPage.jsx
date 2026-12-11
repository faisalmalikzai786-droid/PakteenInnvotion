import { useTranslation } from 'react-i18next';
import ServicesHero from '../components/services/ServicesHero';
import ServicesGrid from '../components/services/ServicesGrid';
import ServiceAdvantages from '../components/services/ServiceAdvantages';
import ServiceProcess from '../components/services/ServiceProcess';
import ServiceCTA from '../components/services/ServiceCTA';
import TechnologiesSection from '../components/home/TechnologiesSection';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ServicesPage() {
  const { t } = useTranslation();
  usePageMeta({
    title: t('servicesPage.metaTitle'),
    description: t('servicesPage.metaDescription'),
  });

  return (
    <article className="services-page">
      <ServicesHero />
      <ServicesGrid />
      <ServiceAdvantages />
      <ServiceProcess />
      <TechnologiesSection />
      <ServiceCTA />
    </article>
  );
}
