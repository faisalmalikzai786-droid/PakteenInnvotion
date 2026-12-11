/**
 * Services catalog — shared by the homepage, listing page, and detail pages.
 * Stable slugs are locale-independent route segments.
 * Titles use the existing homepage translation keys.
 * Summaries and page marketing lines are development copy.
 * features, benefits, solutions, technologies, faqs, and relatedProjectIds
 * stay empty until the client approves real offerings.
 *
 * Inquiry links open `/:locale/request-service?service={id}`.
 * The request page does not store or send the inquiry during the frontend phase.
 */

import { buildLocalizedPath } from '../config/siteConfig';

function emptyCollections() {
  return {
    features: [],
    benefits: [],
    solutions: [],
    technologies: [],
    processSteps: [],
    faqs: [],
    relatedProjectIds: [],
    heroImage: null,
    publicationStatus: 'development-draft',
  };
}

export const SERVICES = [
  {
    id: 'software-development',
    slug: 'software-development',
    titleKey: 'home.services.items.software',
    summaryKey: 'servicesPage.summaries.software',
    icon: 'software',
    displayOrder: 1,
    active: true,
    ...emptyCollections(),
  },
  {
    id: 'website-development',
    slug: 'website-development',
    titleKey: 'home.services.items.website',
    summaryKey: 'servicesPage.summaries.website',
    homeSummaryKey: 'home.services.cards.website',
    icon: 'website',
    displayOrder: 2,
    active: true,
    ...emptyCollections(),
  },
  {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    titleKey: 'home.services.items.mobile',
    homeTitleKey: 'home.services.homeTitles.mobile',
    summaryKey: 'servicesPage.summaries.mobile',
    homeSummaryKey: 'home.services.cards.mobile',
    icon: 'mobile',
    displayOrder: 3,
    active: true,
    ...emptyCollections(),
  },
  {
    id: 'hosting-domain',
    slug: 'hosting-domain',
    titleKey: 'home.services.items.hosting',
    homeTitleKey: 'home.services.homeTitles.hosting',
    summaryKey: 'servicesPage.summaries.hosting',
    homeSummaryKey: 'home.services.cards.hosting',
    icon: 'hosting',
    displayOrder: 4,
    active: true,
    ...emptyCollections(),
  },
  {
    id: 'corporate-email',
    slug: 'corporate-email',
    titleKey: 'home.services.items.email',
    summaryKey: 'servicesPage.summaries.email',
    homeSummaryKey: 'home.services.cards.email',
    icon: 'email',
    displayOrder: 5,
    active: true,
    ...emptyCollections(),
  },
  {
    id: 'graphic-design-branding',
    slug: 'graphic-design-branding',
    titleKey: 'home.services.items.branding',
    homeTitleKey: 'home.services.homeTitles.branding',
    summaryKey: 'servicesPage.summaries.branding',
    homeSummaryKey: 'home.services.cards.branding',
    icon: 'branding',
    displayOrder: 6,
    active: true,
    ...emptyCollections(),
  },
  {
    id: 'technical-support-consulting',
    slug: 'technical-support-consulting',
    titleKey: 'home.services.items.support',
    summaryKey: 'servicesPage.summaries.support',
    icon: 'support',
    displayOrder: 7,
    active: true,
    ...emptyCollections(),
  },
  {
    id: 'website-design',
    slug: 'website-design',
    titleKey: 'home.services.items.websiteDesign',
    summaryKey: 'servicesPage.summaries.websiteDesign',
    homeSummaryKey: 'home.services.cards.websiteDesign',
    icon: 'layout',
    displayOrder: 8,
    active: true,
    ...emptyCollections(),
  },
  {
    id: 'seo-optimization',
    slug: 'seo-optimization',
    titleKey: 'home.services.items.seo',
    summaryKey: 'servicesPage.summaries.seo',
    homeSummaryKey: 'home.services.cards.seo',
    icon: 'search',
    displayOrder: 9,
    active: true,
    ...emptyCollections(),
  },
  {
    id: 'website-maintenance',
    slug: 'website-maintenance',
    titleKey: 'home.services.items.maintenance',
    summaryKey: 'servicesPage.summaries.maintenance',
    homeSummaryKey: 'home.services.cards.maintenance',
    icon: 'wrench',
    displayOrder: 10,
    active: true,
    ...emptyCollections(),
  },
];

const HOMEPAGE_SERVICE_IDS = [
  'website-design',
  'website-development',
  'mobile-app-development',
  'graphic-design-branding',
  'hosting-domain',
  'corporate-email',
  'seo-optimization',
  'website-maintenance',
];

export const PROPOSED_ADVANTAGES = [
  { id: 'expertise', icon: 'briefcase', titleKey: 'servicesPage.advantages.expertise' },
  { id: 'customer', icon: 'users', titleKey: 'servicesPage.advantages.customer' },
  { id: 'quality', icon: 'shield', titleKey: 'servicesPage.advantages.quality' },
  { id: 'support', icon: 'headset', titleKey: 'servicesPage.advantages.support' },
];

export const PROPOSED_PROCESS = [
  { id: 'consult', icon: 'message', titleKey: 'servicesPage.process.consult' },
  { id: 'plan', icon: 'plan', titleKey: 'servicesPage.process.plan' },
  { id: 'build', icon: 'build', titleKey: 'servicesPage.process.build' },
  { id: 'deliver', icon: 'deliver', titleKey: 'servicesPage.process.deliver' },
];

export function getHomepageServices() {
  return HOMEPAGE_SERVICE_IDS.map((id) => SERVICES.find((service) => service.id === id)).filter(Boolean);
}

export function getActiveServices() {
  return SERVICES.filter((service) => service.active).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
}

export function getServiceBySlug(slug) {
  return getActiveServices().find((service) => service.slug === slug) ?? null;
}

export function getRelatedServices(service, limit = 3) {
  const ordered = getActiveServices();
  const index = ordered.findIndex((item) => item.id === service.id);
  if (index < 0) return [];
  const related = [];
  for (let step = 1; related.length < limit && step < ordered.length; step += 1) {
    related.push(ordered[(index + step) % ordered.length]);
  }
  return related;
}

export function getServiceInquiryHref(locale, serviceId) {
  const path = buildLocalizedPath(locale, 'request-service');
  if (!serviceId || serviceId === 'general') return path;
  const params = new URLSearchParams({ service: serviceId });
  return `${path}?${params.toString()}`;
}
