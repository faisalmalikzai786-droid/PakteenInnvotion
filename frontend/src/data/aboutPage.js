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
  missionVision: [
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
  ],
  values: [
    { id: 'innovation', icon: 'lightbulb', titleKey: 'aboutPage.valueInnovation', verified: false },
    { id: 'integrity', icon: 'scale', titleKey: 'aboutPage.valueIntegrity', verified: false },
    { id: 'quality', icon: 'badge', titleKey: 'aboutPage.valueQuality', verified: false },
    { id: 'teamwork', icon: 'users', titleKey: 'aboutPage.valueTeamwork', verified: false },
    { id: 'customer', icon: 'heart', titleKey: 'aboutPage.valueCustomer', verified: false },
    { id: 'excellence', icon: 'award', titleKey: 'aboutPage.valueExcellence', verified: false },
  ],
  /**
   * Public timeline entries must be verified milestones only.
   * Leave this empty until the client approves dates and descriptions.
   */
  milestones: [],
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
};

export default ABOUT_PAGE;
