/**
 * Homepage services catalog — business data separated from UI.
 * Stable slugs are locale-independent route segments.
 * Titles live in locale JSON via titleKey.
 * Treat list as provisional until client approval.
 */

export const SERVICES = [
  {
    id: 'software-development',
    slug: 'software-development',
    titleKey: 'home.services.items.software',
    icon: 'software',
    displayOrder: 1,
    active: true,
  },
  {
    id: 'website-development',
    slug: 'website-development',
    titleKey: 'home.services.items.website',
    icon: 'website',
    displayOrder: 2,
    active: true,
  },
  {
    id: 'mobile-app-development',
    slug: 'mobile-app-development',
    titleKey: 'home.services.items.mobile',
    icon: 'mobile',
    displayOrder: 3,
    active: true,
  },
  {
    id: 'hosting-domain',
    slug: 'hosting-domain',
    titleKey: 'home.services.items.hosting',
    icon: 'hosting',
    displayOrder: 4,
    active: true,
  },
  {
    id: 'corporate-email',
    slug: 'corporate-email',
    titleKey: 'home.services.items.email',
    icon: 'email',
    displayOrder: 5,
    active: true,
  },
  {
    id: 'graphic-design-branding',
    slug: 'graphic-design-branding',
    titleKey: 'home.services.items.branding',
    icon: 'branding',
    displayOrder: 6,
    active: true,
  },
  {
    id: 'technical-support-consulting',
    slug: 'technical-support-consulting',
    titleKey: 'home.services.items.support',
    icon: 'support',
    displayOrder: 7,
    active: true,
  },
];

export function getActiveServices() {
  return SERVICES.filter((service) => service.active).sort(
    (a, b) => a.displayOrder - b.displayOrder,
  );
}
