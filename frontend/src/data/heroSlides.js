import { ASSETS, ROUTES } from '../config/siteConfig';

/**
 * Data-driven hero slides.
 * Content keys resolve through i18n. Imagery uses central asset references.
 * Only one draft slide is provided; do not invent additional company announcements.
 */
const heroSlides = [
  {
    id: 'slide-1',
    contentKey: 'heroSlides.slide1',
    portraitSrc: ASSETS.leadershipPortrait,
    backgroundSrc: ASSETS.heroBackground,
    ctaPath: ROUTES.requestService,
    showLeadership: true,
    showSlogan: true,
  },
];

export default heroSlides;
