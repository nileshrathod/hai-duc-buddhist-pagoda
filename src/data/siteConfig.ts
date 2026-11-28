import heroPagodaImg from '../assets/images/hero_pagoda_sanctuary_1795828090528.jpg';
import goldenBuddhaAltarImg from '../assets/images/golden_buddha_altar_1795828091116.jpg';
import lotusGardenImg from '../assets/images/temple_lotus_garden_1795828093813.jpg';
import incenseCeremonyImg from '../assets/images/incense_lantern_ceremony_1795828092949.jpg';
import meditationHallImg from '../assets/images/meditation_hall_stillness_1795828094171.jpg';
import lanternFestivalImg from '../assets/images/lantern_festival_courtyard_1795828096777.jpg';

export interface NavItem {
  label: string;
  to: string;
}

export interface LeadershipPlaceholder {
  id: string;
  role: string;
  statusNote: string;
  responsibility: string;
}

/**
 * Centralized photography configuration.
 * Static ES imports ensure Vite hashes, bundles, and resolves every image
 * accurately under both domain-root hosting and GitHub Pages repository subpaths.
 * Replace the files in `src/assets/images/` with authorized photographs of
 * Hai Duc Buddhist Pagoda without editing layout components.
 */
export const TEMPLE_IMAGES = {
  heroPagoda: heroPagodaImg,
  goldenBuddhaAltar: goldenBuddhaAltarImg,
  lotusGarden: lotusGardenImg,
  incenseCeremony: incenseCeremonyImg,
  meditationHall: meditationHallImg,
  lanternFestival: lanternFestivalImg,
} as const;

/**
 * Strictly verified public reference details for Hai Duc Buddhist Pagoda.
 * Unconfirmed fields are isolated in `UNCONFIRMED_PLACEHOLDERS` below.
 */
export const VERIFIED_TEMPLE_INFO = {
  name: 'Hai Duc Buddhist Pagoda',
  shortName: 'Hai Duc Pagoda',
  traditionContext: 'Vietnamese Mahayana Buddhist community',
  address: {
    street: '901 Cameron Street',
    city: 'Regina',
    province: 'Saskatchewan',
    provinceCode: 'SK',
    postalCode: 'S4T 2S5',
    country: 'Canada',
    fullSingleLine: '901 Cameron Street, Regina, Saskatchewan S4T 2S5, Canada',
  },
  phone: {
    display: '306-565-0539',
    href: 'tel:+13065650539',
  },
  links: {
    googleMapsListing: 'https://maps.app.goo.gl/B6SrEDtB43MNcRhz9',
    googleMapsDirections:
      'https://www.google.com/maps/dir/?api=1&destination=Hai+Duc+Buddhist+Pagoda,+901+Cameron+Street,+Regina,+SK+S4T+2S5,+Canada',
    instagramLocation:
      'https://www.instagram.com/explore/locations/511544255702820/hai-duc-buddhist-pagoda/',
    // Populate only when an official Hai Duc Buddhist Pagoda Facebook page is verified
    facebookPage: undefined as string | undefined,
  },
  // Populate only when an official temple email address is verified
  verifiedEmail: undefined as string | undefined,
  mapsQuery: 'Hai Duc Buddhist Pagoda, 901 Cameron Street, Regina, Saskatchewan S4T 2S5, Canada',
} as const;

/**
 * Unconfirmed operational details clearly marked so temple management
 * can replace them once approved.
 */
export const UNCONFIRMED_PLACEHOLDERS = {
  visitingHoursNotice: 'Please contact the temple to confirm visiting hours.',
  emailNotice: 'Official email address to be confirmed by the temple.',
  imageryNotice:
    'Illustrative Vietnamese Buddhist temple photography is shown in this website prototype and may be replaced with authorized photographs of Hai Duc Buddhist Pagoda.',
  leadershipRoles: [
    {
      id: 'temple-leadership',
      role: 'Temple Leadership',
      statusNote: 'Leadership information to be confirmed',
      responsibility:
        'Stewardship of the pagoda sanctuary, religious calendar, and long-term community care.',
    },
    {
      id: 'religious-guidance',
      role: 'Religious Guidance',
      statusNote: 'Leadership information to be confirmed',
      responsibility:
        'Dharma study, chanting traditions, ceremonial observance, and spiritual counsel.',
    },
    {
      id: 'community-coordination',
      role: 'Community Coordination',
      statusNote: 'Leadership information to be confirmed',
      responsibility:
        'Welcoming visitors, supporting families, and coordinating cultural gatherings.',
    },
    {
      id: 'volunteer-coordination',
      role: 'Volunteer Coordination',
      statusNote: 'Leadership information to be confirmed',
      responsibility:
        'Organizing temple upkeep, festival hospitality, and community service initiatives.',
    },
  ] as LeadershipPlaceholder[],
};

export const PRIMARY_NAV_LINKS: NavItem[] = [
  {label: 'About', to: '/about'},
  {label: 'Buddhism', to: '/buddhism'},
  {label: 'Traditions', to: '/traditions'},
  {label: 'Events', to: '/events'},
  {label: 'Gallery', to: '/gallery'},
];

export const SECONDARY_NAV_LINKS: NavItem[] = [
  {label: 'Visit Us', to: '/visit'},
  {label: 'Contact Us', to: '/contact'},
  {label: 'Donate', to: '/donate'},
  {label: 'Privacy Policy', to: '/privacy'},
];
