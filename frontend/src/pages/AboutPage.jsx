import { useTranslation } from 'react-i18next';
import PageHero from '../components/about/PageHero';
import CompanyIntroduction from '../components/about/CompanyIntroduction';
import AboutStatistics from '../components/about/AboutStatistics';
import MissionVision from '../components/about/MissionVision';
import CoreValues from '../components/about/CoreValues';
import CompanyTimeline from '../components/about/CompanyTimeline';
import LeadershipSection from '../components/about/LeadershipSection';
import ServiceRequestCTA from '../components/about/ServiceRequestCTA';
import { ABOUT_PAGE } from '../data/aboutPage';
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
      <MissionVision />
      <CoreValues />
      <CompanyTimeline milestones={ABOUT_PAGE.milestones} />
      <LeadershipSection />
      <ServiceRequestCTA />
    </article>
  );
}
