/**
 * Company overview development data for Phase 02.
 * Values and copy are provisional until client approval.
 * Structure is prepared for future CMS/API mapping.
 */

import { ASSETS } from '../config/siteConfig';

export const COMPANY_OVERVIEW = {
  contentStatus: 'development-draft',
  verified: false,
  image: {
    /* Set approvedSrc when the official building photograph is supplied */
    approvedSrc: null,
    preferredSrc: '/assets/images/company-building.webp',
    fallbackPlaceholder: ASSETS.companyBuilding,
    width: 960,
    height: 520,
  },
  statistics: [
    {
      id: 'established',
      value: '2022',
      displayValue: '2022',
      icon: 'calendar',
      labelKey: 'home.about.statistics.established',
      order: 1,
    },
    {
      id: 'projects',
      value: 150,
      displayValue: '150+',
      icon: 'folderCheck',
      labelKey: 'home.about.statistics.projects',
      order: 2,
    },
    {
      id: 'clients',
      value: 500,
      displayValue: '500+',
      icon: 'users',
      labelKey: 'home.about.statistics.clients',
      order: 3,
    },
  ],
};

export default COMPANY_OVERVIEW;
