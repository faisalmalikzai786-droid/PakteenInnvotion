import { useTranslation } from 'react-i18next';
import PageHero from '../components/about/PageHero';
import CompanyIntroduction from '../components/about/CompanyIntroduction';
import AboutStatistics from '../components/about/AboutStatistics';
import MissionVisionValues from '../components/about/MissionVisionValues';
import LeadershipSection from '../components/about/LeadershipSection';
import WhyChooseUs from '../components/about/WhyChooseUs';
import ServiceRequestCTA from '../components/about/ServiceRequestCTA';
import { usePageMeta } from '../hooks/usePageMeta';

export default function AboutPage() {
  const { t } = useTranslation();
  usePageMeta({
    title: t('aboutPage.metaTitle'),
    description: t('aboutPage.metaDescription'),
  });

  return (
    <article className="about-page">
      <PageHero />
      <CompanyIntroduction />
      <AboutStatistics />
      <MissionVisionValues />
      <LeadershipSection />
      <WhyChooseUs />
      <ServiceRequestCTA />
    </article>
  );
}
