/**
 * Homepage testimonials catalog — business data separated from UI.
 * Quotes and names live in locale JSON via translation keys.
 *
 * Records with status !== 'published' or isPlaceholder === true are
 * development content only. Production excludes them.
 * Do not invent genuine customer endorsements.
 */

export const TESTIMONIALS = [
  {
    id: 'testimonial-001',
    reviewerNameKey: 'home.testimonials.items.one.name',
    quoteKey: 'home.testimonials.items.one.quote',
    rating: 5,
    displayOrder: 1,
    status: 'draft',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-002',
    reviewerNameKey: 'home.testimonials.items.two.name',
    quoteKey: 'home.testimonials.items.two.quote',
    rating: 5,
    displayOrder: 2,
    status: 'draft',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-003',
    reviewerNameKey: 'home.testimonials.items.three.name',
    quoteKey: 'home.testimonials.items.three.quote',
    rating: 5,
    displayOrder: 3,
    status: 'draft',
    isPlaceholder: true,
  },
];

function isPublishedTestimonial(item) {
  return item.status === 'published' && !item.isPlaceholder;
}

/**
 * Development: includes clearly labeled draft fixtures for carousel QA.
 * Production: only published, non-placeholder testimonials.
 */
export function getHomepageTestimonials({ allowPlaceholders = import.meta.env.DEV } = {}) {
  const pool = allowPlaceholders
    ? TESTIMONIALS
    : TESTIMONIALS.filter(isPublishedTestimonial);

  return pool.sort((a, b) => a.displayOrder - b.displayOrder);
}
