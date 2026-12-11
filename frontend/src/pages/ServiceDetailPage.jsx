import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ServiceDetailHero from '../components/services/ServiceDetailHero';
import ServiceOverview from '../components/services/ServiceOverview';
import ServiceFeatureList from '../components/services/ServiceFeatureList';
import ServiceSolutions from '../components/services/ServiceSolutions';
import ServiceTechnologies from '../components/services/ServiceTechnologies';
import ServiceProcess from '../components/services/ServiceProcess';
import RelatedProjects from '../components/services/RelatedProjects';
import ServiceFAQ from '../components/services/ServiceFAQ';
import RelatedServices from '../components/services/RelatedServices';
import ServiceCTA from '../components/services/ServiceCTA';
import NotFoundPage from './NotFoundPage';
import { getServiceBySlug } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';

export default function ServiceDetailPage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const title = service ? t(service.titleKey) : '';

  usePageMeta({
    title: service ? t('servicesPage.detailMetaTitle', { service: title }) : t('notFound.title'),
    description: service
      ? t('servicesPage.detailMetaDescription', { service: title })
      : t('notFound.body'),
  });

  if (!service) return <NotFoundPage />;

  return (
    <article className="service-detail-page">
      <ServiceDetailHero service={service} />
      <ServiceOverview />
      <ServiceFeatureList headingKey="servicesPage.featuresHeading" items={service.features} />
      <ServiceFeatureList headingKey="servicesPage.benefitsHeading" items={service.benefits} />
      <ServiceSolutions items={service.solutions} />
      <ServiceTechnologies technologyIds={service.technologies} />
      <ServiceProcess steps={service.processSteps.length ? service.processSteps : undefined} />
      <RelatedProjects projectIds={service.relatedProjectIds} />
      <ServiceFAQ items={service.faqs} />
      <RelatedServices service={service} />
      <ServiceCTA
        serviceId={service.id}
        headingKey="servicesPage.detailCtaHeadline"
        bodyKey="servicesPage.detailCtaBody"
        buttonKey="servicesPage.requestThis"
      />
    </article>
  );
}
