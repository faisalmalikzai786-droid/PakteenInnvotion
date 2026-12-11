import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ProjectDetailHero from '../components/portfolio/ProjectDetailHero';
import ProjectInformation from '../components/portfolio/ProjectInformation';
import ProjectStory from '../components/portfolio/ProjectStory';
import ProjectFeatures from '../components/portfolio/ProjectFeatures';
import ProjectTechnologies from '../components/portfolio/ProjectTechnologies';
import ProjectGallery from '../components/portfolio/ProjectGallery';
import ProjectResults from '../components/portfolio/ProjectResults';
import ProjectConnections from '../components/portfolio/ProjectConnections';
import ProjectNavigation from '../components/portfolio/ProjectNavigation';
import ServiceCTA from '../components/services/ServiceCTA';
import NotFoundPage from './NotFoundPage';
import { getProjectBySlug } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ProjectDetailPage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const title = project ? t(project.titleKey) : '';

  usePageMeta({
    title: project
      ? t('portfolioPage.detailMetaTitle', { project: title })
      : t('notFound.title'),
    description: project
      ? t('portfolioPage.detailMetaDescription', { project: title })
      : t('notFound.body'),
  });

  if (!project) return <NotFoundPage />;

  const serviceId = project.serviceIds?.[0] || 'general';

  return (
    <article className="project-detail-page">
      <ProjectDetailHero project={project} />
      <ProjectInformation project={project} />
      <ProjectStory headingKey="portfolioPage.overviewHeading" bodyKey={project.fullDescriptionKey} />
      <ProjectStory headingKey="portfolioPage.challengeHeading" bodyKey={project.challengeKey} />
      <ProjectStory headingKey="portfolioPage.solutionHeading" bodyKey={project.solutionKey} />
      <ProjectFeatures features={project.features} />
      <ProjectTechnologies technologyIds={project.technologies} />
      <ProjectGallery project={project} />
      <ProjectResults results={project.results} />
      <ProjectConnections project={project} />
      <ProjectNavigation project={project} />
      <ServiceCTA
        serviceId={serviceId}
        headingKey="portfolioPage.detailCtaHeadline"
        bodyKey="portfolioPage.detailCtaBody"
        buttonKey="nav.requestServices"
      />
    </article>
  );
}
