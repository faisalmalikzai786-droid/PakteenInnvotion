/**
 * Temporary homepage visuals for design review.
 * The source sheet is kept at /images/homepage/source/homepage-assets-reference.jpg.
 *
 * Switch `heroVisual` to "leadership" to restore the approved portrait.
 * These files are samples. They are not the Pakteen office, logo, or client work.
 * Placeholder project covers are applied only in development.
 */

export const HOMEPAGE_MEDIA = {
  preview: true,
  heroVisual: 'executive',
  heroTechnology: '/images/homepage/hero-technology.webp',
  heroExecutive: '/images/homepage/hero-executive.webp',
  aboutCompany: '/images/homepage/about-company.webp',
  websiteSolutions: '/images/homepage/website-solutions.webp',
  softwareSolutions: '/images/homepage/software-solutions.webp',
  ctaBackground: '/images/homepage/cta-background.webp',
  serviceIcons: {
    'website-design': '/images/homepage/icon-website-design.webp',
    'website-development': '/images/homepage/icon-website-development.webp',
    'mobile-app-development': '/images/homepage/icon-mobile.webp',
    'graphic-design-branding': '/images/homepage/icon-graphic-design.webp',
    'hosting-domain': '/images/homepage/icon-hosting.webp',
    'corporate-email': '/images/homepage/icon-email.webp',
    'seo-optimization': '/images/homepage/icon-seo.webp',
    'website-maintenance': '/images/homepage/icon-maintenance.webp',
  },
  projectCovers: {
    'project-001': '/images/homepage/project-software.webp',
    'project-002': '/images/homepage/project-mobile.webp',
    'project-005': '/images/homepage/project-website.webp',
  },
};

export function getHomepageProjectImage(project) {
  if (!import.meta.env.DEV || !project?.isPlaceholder) return project.image;
  return HOMEPAGE_MEDIA.projectCovers[project.id] || project.image;
}
