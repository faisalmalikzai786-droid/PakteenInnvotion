/**
 * About page content map.
 * Copy keys resolve through i18n. Unverified sections stay marked so they
 * are not presented as official company statements.
 * Shape is ready for a future PHP/CMS payload; this file does not call an API.
 */

import { ASSETS } from '../config/siteConfig';

export const ABOUT_PAGE = {
  contentStatus: 'development-draft',
  introduction: {
    labelKey: 'home.about.label',
    titleKey: 'home.about.title',
    bodyKey: 'home.about.description',
    imageAltKey: 'home.about.imageAlt',
    imagePlaceholderKey: 'home.about.imagePlaceholder',
  },
  principles: [
    {
      id: 'mission',
      icon: 'target',
      titleKey: 'aboutPage.missionTitle',
      bodyKey: 'aboutPage.pendingStatement',
      verified: false,
    },
    {
      id: 'vision',
      icon: 'eye',
      titleKey: 'aboutPage.visionTitle',
      bodyKey: 'aboutPage.pendingStatement',
      verified: false,
    },
    {
      id: 'values',
      icon: 'gem',
      titleKey: 'aboutPage.valuesTitle',
      bodyKey: 'aboutPage.pendingStatement',
      verified: false,
    },
  ],
  leadership: [
    {
      id: 'primary-leadership',
      verified: false,
      nameKey: 'heroSlides.slide1.leadershipName',
      roleKey: 'heroSlides.slide1.leadershipTitle',
      bioKey: 'aboutPage.bioPending',
      photo: ASSETS.leadershipPortrait,
      photoAltKey: 'hero.portraitAlt',
      links: [],
    },
  ],
  strengths: [
    {
      id: 'expertise',
      icon: 'briefcase',
      titleKey: 'aboutPage.whyExpertise',
      bodyKey: 'aboutPage.whyPending',
      verified: false,
    },
    {
      id: 'innovation',
      icon: 'lightbulb',
      titleKey: 'aboutPage.whyInnovation',
      bodyKey: 'aboutPage.whyPending',
      verified: false,
    },
    {
      id: 'quality',
      icon: 'shield',
      titleKey: 'aboutPage.whyQuality',
      bodyKey: 'aboutPage.whyPending',
      verified: false,
    },
    {
      id: 'support',
      icon: 'headset',
      titleKey: 'aboutPage.whySupport',
      bodyKey: 'aboutPage.whyPending',
      verified: false,
    },
  ],
};

export default ABOUT_PAGE;
