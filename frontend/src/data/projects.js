/**
 * Portfolio catalog shared by the homepage, the listing page, and case studies.
 * Stable slugs are locale-independent route segments.
 * Titles and image descriptions live in locale JSON.
 *
 * A project is public only when status is "published" and isPlaceholder is not true.
 * Draft records stay available in development so the existing homepage fixtures
 * can be reviewed. They are not approved client work.
 * Confirm genuine projects before publishing.
 *
 * Future PHP/MySQL records can use the same fields:
 * id, slug, categoryId, serviceIds, title, descriptions, cover, featured,
 * client, industry, dates, challenge, solution, features, technologies,
 * gallery, results, projectUrl, relatedProjectIds, SEO, displayOrder, publicationStatus.
 */

function caseStudyDefaults(record) {
  return {
    shortDescriptionKey: null,
    fullDescriptionKey: null,
    clientName: null,
    industry: null,
    completionDate: null,
    duration: null,
    challengeKey: null,
    solutionKey: null,
    features: [],
    technologies: [],
    results: [],
    projectUrl: null,
    serviceIds: [],
    relatedProjectIds: [],
    galleryImages: record.image
      ? [{ src: record.image, altKey: record.imageAltKey }]
      : [],
    publicationStatus: record.status,
  };
}

function defineProject(record) {
  return {
    ...caseStudyDefaults(record),
    ...record,
  };
}

export const PROJECTS = [
  defineProject({
    id: 'project-001',
    slug: 'business-management-software',
    categoryId: 'software',
    titleKey: 'home.portfolio.items.businessSoftware.title',
    categoryKey: 'home.portfolio.categories.software',
    image: '/assets/projects/business-software.svg',
    imageAltKey: 'home.portfolio.items.businessSoftware.imageAlt',
    featured: true,
    displayOrder: 1,
    status: 'draft',
    isPlaceholder: true,
  }),
  defineProject({
    id: 'project-002',
    slug: 'mobile-application',
    categoryId: 'mobile',
    titleKey: 'home.portfolio.items.mobileApplication.title',
    categoryKey: 'home.portfolio.categories.mobile',
    image: '/assets/projects/mobile-application.svg',
    imageAltKey: 'home.portfolio.items.mobileApplication.imageAlt',
    featured: true,
    displayOrder: 2,
    status: 'draft',
    isPlaceholder: true,
  }),
  defineProject({
    id: 'project-003',
    slug: 'analytics-dashboard',
    categoryId: 'dashboard',
    titleKey: 'home.portfolio.items.analyticsDashboard.title',
    categoryKey: 'home.portfolio.categories.dashboard',
    image: '/assets/projects/analytics-dashboard.svg',
    imageAltKey: 'home.portfolio.items.analyticsDashboard.imageAlt',
    featured: true,
    displayOrder: 3,
    status: 'draft',
    isPlaceholder: true,
  }),
  defineProject({
    id: 'project-004',
    slug: 'corporate-branding',
    categoryId: 'branding',
    titleKey: 'home.portfolio.items.corporateBranding.title',
    categoryKey: 'home.portfolio.categories.branding',
    image: '/assets/projects/corporate-branding.svg',
    imageAltKey: 'home.portfolio.items.corporateBranding.imageAlt',
    featured: true,
    displayOrder: 4,
    status: 'draft',
    isPlaceholder: true,
  }),
  defineProject({
    id: 'project-005',
    slug: 'digital-commerce-platform',
    categoryId: 'commerce',
    titleKey: 'home.portfolio.items.digitalCommerce.title',
    categoryKey: 'home.portfolio.categories.commerce',
    image: '/assets/projects/digital-commerce.svg',
    imageAltKey: 'home.portfolio.items.digitalCommerce.imageAlt',
    featured: true,
    displayOrder: 5,
    status: 'draft',
    isPlaceholder: true,
  }),
];

const HOMEPAGE_LIMIT = 5;

export function isPublicProject(project) {
  return Boolean(project) && project.status === 'published' && project.isPlaceholder !== true;
}

function byDisplayOrder(a, b) {
  return a.displayOrder - b.displayOrder;
}

function isPublishedProject(project) {
  return isPublicProject(project) && project.featured;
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

  return pool.sort(byDisplayOrder).slice(0, HOMEPAGE_LIMIT);
}

/**
 * Listing and case-study navigation.
 * Production returns published projects only.
 * Development also returns the existing labeled placeholders.
 */
export function getPortfolioProjects() {
  const source = import.meta.env.DEV ? PROJECTS : PROJECTS.filter(isPublicProject);
  return [...source].sort(byDisplayOrder);
}

export function getProjectBySlug(slug) {
  const project = PROJECTS.find((item) => item.slug === slug) ?? null;
  if (!project) return null;
  if (isPublicProject(project)) return project;
  if (import.meta.env.DEV && project.isPlaceholder) return project;
  return null;
}

/** Approved featured project only. Draft fixtures never qualify. */
export function getApprovedFeaturedProject() {
  return PROJECTS.filter(isPublicProject)
    .sort(byDisplayOrder)
    .find((project) => project.featured) ?? null;
}

export function getCategoryIds(projects) {
  const ids = [];
  projects.forEach((project) => {
    if (project.categoryId && !ids.includes(project.categoryId)) ids.push(project.categoryId);
  });
  return ids;
}

export function getPublicRelatedProjects(project, limit = 3) {
  const published = PROJECTS.filter(isPublicProject).sort(byDisplayOrder);
  const sameCategory = published.filter(
    (item) => item.id !== project.id && item.categoryId && item.categoryId === project.categoryId,
  );
  const others = published.filter(
    (item) => item.id !== project.id && !sameCategory.includes(item),
  );
  const preferred = project.relatedProjectIds?.length
    ? published.filter((item) => project.relatedProjectIds.includes(item.id) && item.id !== project.id)
    : [];
  const merged = [...preferred];
  [...sameCategory, ...others].forEach((item) => {
    if (!merged.some((existing) => existing.id === item.id)) merged.push(item);
  });
  return merged.slice(0, limit);
}

export function getProjectNeighbors(project) {
  const list = getPortfolioProjects();
  const index = list.findIndex((item) => item.id === project.id);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: index > 0 ? list[index - 1] : null,
    next: index < list.length - 1 ? list[index + 1] : null,
  };
}
