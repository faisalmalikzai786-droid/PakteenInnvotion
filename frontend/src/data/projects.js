/**
 * Homepage portfolio catalog — business data separated from UI.
 * Stable slugs are locale-independent route segments.
 * Titles/alts live in locale JSON via translation keys.
 *
 * Records with status !== 'published' or isPlaceholder === true are
 * development content only. Production homepage excludes them.
 * Confirm genuine projects before publishing.
 */

export const PROJECTS = [
  {
    id: 'project-001',
    slug: 'business-management-software',
    titleKey: 'home.portfolio.items.businessSoftware.title',
    categoryKey: 'home.portfolio.categories.software',
    image: '/assets/projects/business-software.svg',
    imageAltKey: 'home.portfolio.items.businessSoftware.imageAlt',
    featured: true,
    displayOrder: 1,
    status: 'draft',
    isPlaceholder: true,
  },
  {
    id: 'project-002',
    slug: 'mobile-application',
    titleKey: 'home.portfolio.items.mobileApplication.title',
    categoryKey: 'home.portfolio.categories.mobile',
    image: '/assets/projects/mobile-application.svg',
    imageAltKey: 'home.portfolio.items.mobileApplication.imageAlt',
    featured: true,
    displayOrder: 2,
    status: 'draft',
    isPlaceholder: true,
  },
  {
    id: 'project-003',
    slug: 'analytics-dashboard',
    titleKey: 'home.portfolio.items.analyticsDashboard.title',
    categoryKey: 'home.portfolio.categories.dashboard',
    image: '/assets/projects/analytics-dashboard.svg',
    imageAltKey: 'home.portfolio.items.analyticsDashboard.imageAlt',
    featured: true,
    displayOrder: 3,
    status: 'draft',
    isPlaceholder: true,
  },
  {
    id: 'project-004',
    slug: 'corporate-branding',
    titleKey: 'home.portfolio.items.corporateBranding.title',
    categoryKey: 'home.portfolio.categories.branding',
    image: '/assets/projects/corporate-branding.svg',
    imageAltKey: 'home.portfolio.items.corporateBranding.imageAlt',
    featured: true,
    displayOrder: 4,
    status: 'draft',
    isPlaceholder: true,
  },
  {
    id: 'project-005',
    slug: 'digital-commerce-platform',
    titleKey: 'home.portfolio.items.digitalCommerce.title',
    categoryKey: 'home.portfolio.categories.commerce',
    image: '/assets/projects/digital-commerce.svg',
    imageAltKey: 'home.portfolio.items.digitalCommerce.imageAlt',
    featured: true,
    displayOrder: 5,
    status: 'draft',
    isPlaceholder: true,
  },
];

const HOMEPAGE_LIMIT = 5;

function isPublishedProject(project) {
  return project.status === 'published' && !project.isPlaceholder && project.featured;
}

/**
 * Featured homepage previews.
 * Development: includes clearly marked draft placeholders for layout QA.
 * Production: only published, non-placeholder featured projects.
 */
export function getHomepageProjects({ allowPlaceholders = import.meta.env.DEV } = {}) {
  const pool = allowPlaceholders
    ? PROJECTS.filter((project) => project.featured)
    : PROJECTS.filter(isPublishedProject);

  return pool.sort((a, b) => a.displayOrder - b.displayOrder).slice(0, HOMEPAGE_LIMIT);
}
