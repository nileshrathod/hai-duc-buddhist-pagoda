import {SAMPLE_EVENTS} from '../data/eventsData';
import {GALLERY_IMAGES} from '../data/galleryData';
import {UNCONFIRMED_PLACEHOLDERS, VERIFIED_TEMPLE_INFO} from '../data/siteConfig';
import {
  CMS_SCHEMA_VERSION,
  ContactSocialLinkItem,
  EventCategoryItem,
  GalleryAlbum,
  ManagedGalleryImage,
  ManagedTempleEvent,
  SiteDataSnapshot,
  TempleInfoData,
  WebsiteSettingsData,
} from '../types/cms';

const SEED_TIMESTAMP = '2026-11-28T00:00:00.000Z';

export const DEFAULT_EVENT_CATEGORIES: EventCategoryItem[] = [
  {
    id: 'cat-ceremonies',
    name: 'Buddhist Ceremonies',
    colorKey: 'gold',
    description: 'Chanting services, blessing rites, and lunar liturgical observances.',
  },
  {
    id: 'cat-meditation',
    name: 'Meditation and Dharma Talks',
    colorKey: 'sage',
    description: 'Quiet sitting, breath mindfulness, and Buddhist philosophy study.',
  },
  {
    id: 'cat-festivals',
    name: 'Festivals and Special Celebrations',
    colorKey: 'crimson',
    description: 'Major seasonal observances such as Vesak, Vu Lan, and Lunar New Year.',
  },
  {
    id: 'cat-community',
    name: 'Community Events',
    colorKey: 'indigo',
    description: 'Open houses, interfaith hospitality, and family gatherings.',
  },
  {
    id: 'cat-classes',
    name: 'Classes and Workshops',
    colorKey: 'teal',
    description: 'Structured learning sessions, youth heritage, and cultural workshops.',
  },
  {
    id: 'cat-volunteer',
    name: 'Volunteer Activities',
    colorKey: 'bronze',
    description: 'Temple care, garden upkeep, and community service days.',
  },
  {
    id: 'cat-other',
    name: 'Other',
    colorKey: 'stone',
    description: 'General temple announcements and special notices.',
  },
];

function mapLegacyCategoryToId(legacyCategory: string): {id: string; name: string} {
  switch (legacyCategory) {
    case 'Buddhist Festival':
      return {id: 'cat-festivals', name: 'Festivals and Special Celebrations'};
    case 'Meditation & Reflection':
      return {id: 'cat-meditation', name: 'Meditation and Dharma Talks'};
    case 'Community Gathering':
      return {id: 'cat-community', name: 'Community Events'};
    default: {
      const match = DEFAULT_EVENT_CATEGORIES.find(
        (c) => c.name.toLowerCase() === legacyCategory.toLowerCase()
      );
      return match ? {id: match.id, name: match.name} : {id: 'cat-other', name: 'Other'};
    }
  }
}

export const DEFAULT_GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    id: 'alb-architecture',
    title: 'Temple Architecture & Gardens',
    description:
      'Illustrative views of traditional Vietnamese Buddhist pagoda roofs, peaceful courtyards, and blooming lotus waters.',
    coverImageId: 'pagoda-courtyard-exterior',
    order: 0,
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'alb-sanctuary',
    title: 'Buddha Statues & Devotion',
    description:
      'Gilded sanctuary altars, incense offerings, and quiet spaces for contemplation and mindfulness.',
    coverImageId: 'gilded-shakyamuni-sanctuary',
    order: 1,
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  },
  {
    id: 'alb-festivals',
    title: 'Festivals & Community Spaces',
    description:
      'Evening lotus lantern gatherings and sunlit halls prepared for communal meditation and Dharma study.',
    coverImageId: 'evening-lantern-gathering',
    order: 2,
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  },
];

function mapGalleryCategoryToAlbumId(category: string): string {
  switch (category) {
    case 'Temple Architecture':
    case 'Gardens':
      return 'alb-architecture';
    case 'Buddha Statues':
    case 'Ceremonies':
      return 'alb-sanctuary';
    default:
      return 'alb-festivals';
  }
}

export function createSeedTempleInfo(): TempleInfoData {
  return {
    name: VERIFIED_TEMPLE_INFO.name,
    shortName: VERIFIED_TEMPLE_INFO.shortName,
    traditionContext: VERIFIED_TEMPLE_INFO.traditionContext,
    shortIntro:
      'Welcome to Hai Duc Buddhist Pagoda, a place to explore Buddhist teachings, nurture compassion, and connect with a community rooted in spiritual practice and cultural heritage.',
    aboutHeading: 'Serving Spiritual & Cultural Life on Cameron Street',
    aboutParagraphs: [
      `Situated at ${VERIFIED_TEMPLE_INFO.address.street} in Regina, Saskatchewan, ${VERIFIED_TEMPLE_INFO.name} provides a dedicated space for religious observance, quiet prayer, and community belonging within the ${VERIFIED_TEMPLE_INFO.traditionContext}.`,
      'In Vietnamese culture, a pagoda (Chùa) is far more than a building. It is a gentle anchor of remembrance and renewal — a place where families mark lunar festivals, honour parents and ancestors, seek peace during times of transition, and share the timeless ethical teachings of Shakyamuni Buddha with younger generations.',
      'At the same time, Buddhist sanctuaries have historically welcomed respectful guests from all walks of life. Visitors who wish to learn about Buddhist philosophy, sit quietly in reflection, or experience cultural hospitality are warmly encouraged to connect with the temple before visiting.',
    ],
    templeHistory:
      'Historical milestones specific to Hai Duc Buddhist Pagoda will be added here once verified and approved by temple leadership.',
    templeHistoryIsPlaceholder: true,
    buddhismIntro:
      'An accessible introduction to Buddhist wisdom, compassion, mindfulness, and ethical living — written for newcomers and lifelong students alike.',
    address: {...VERIFIED_TEMPLE_INFO.address},
    phoneDisplay: VERIFIED_TEMPLE_INFO.phone.display,
    phoneHref: VERIFIED_TEMPLE_INFO.phone.href,
    publicEmail: '',
    publicEmailPlaceholderNote: UNCONFIRMED_PLACEHOLDERS.emailNotice,
    openingHours: '',
    openingHoursPlaceholderNote: UNCONFIRMED_PLACEHOLDERS.visitingHoursNotice,
    googleMapsListingUrl: VERIFIED_TEMPLE_INFO.links.googleMapsListing,
    googleMapsDirectionsUrl: VERIFIED_TEMPLE_INFO.links.googleMapsDirections,
    mapsQuery: VERIFIED_TEMPLE_INFO.mapsQuery,
    visitorInstructions:
      'First-time visitors are always welcome — dress modestly, remove outdoor footwear at the sanctuary entrance, silence mobile devices, and phone ahead to confirm visiting hours.',
    footerText:
      'A peaceful sanctuary serving the Vietnamese Mahayana Buddhist community and welcoming visitors in Regina, Saskatchewan to explore Buddhist wisdom, compassion, and quiet reflection.',
    copyrightText: `${VERIFIED_TEMPLE_INFO.name}. All rights reserved.`,
    updatedAt: SEED_TIMESTAMP,
  };
}

export function createSeedContactSocialLinks(): ContactSocialLinkItem[] {
  return [
    {
      id: 'link-directions',
      type: 'google-maps-directions',
      label: 'Get Directions',
      value: VERIFIED_TEMPLE_INFO.address.fullSingleLine,
      url: VERIFIED_TEMPLE_INFO.links.googleMapsDirections,
      enabled: true,
      order: 0,
      placements: ['footer', 'contact', 'visit', 'home'],
      notes: 'Verified turn-by-turn Google Maps directions to 901 Cameron Street.',
    },
    {
      id: 'link-google-maps',
      type: 'google-maps',
      label: 'Google Maps',
      value: 'Hai Duc Buddhist Pagoda on Google Maps',
      url: VERIFIED_TEMPLE_INFO.links.googleMapsListing,
      enabled: true,
      order: 1,
      placements: ['footer', 'contact', 'visit', 'home'],
      notes: 'Verified Google Maps business listing.',
    },
    {
      id: 'link-instagram',
      type: 'instagram',
      label: 'Instagram',
      value: 'Hai Duc Buddhist Pagoda Location',
      url: VERIFIED_TEMPLE_INFO.links.instagramLocation,
      enabled: true,
      order: 2,
      placements: ['footer', 'contact', 'visit', 'home'],
      notes: 'Verified Instagram location page.',
    },
    {
      id: 'link-phone',
      type: 'phone',
      label: VERIFIED_TEMPLE_INFO.phone.display,
      value: VERIFIED_TEMPLE_INFO.phone.display,
      url: VERIFIED_TEMPLE_INFO.phone.href,
      enabled: true,
      order: 3,
      placements: ['footer', 'contact', 'visit', 'home'],
      notes: 'Verified temple telephone number.',
    },
  ];
}

export function createSeedWebsiteSettings(): WebsiteSettingsData {
  return {
    defaultTheme: 'system',
    announcementEnabled: false,
    announcementTitle: 'Temple Notice',
    announcementText: '',
    announcementLinkLabel: 'Plan Your Visit',
    announcementLinkTo: '/visit',
    galleryDesktopColumns: 4,
    galleryShowCaptions: true,
    galleryShowAlbumTabs: true,
    calendarDefaultView: 'month',
    calendarWeekStartsOn: 0,
    showPrototypeFooterNotice: true,
    updatedAt: SEED_TIMESTAMP,
  };
}

export function createSeedSiteData(): SiteDataSnapshot {
  const events: ManagedTempleEvent[] = SAMPLE_EVENTS.map((evt, idx) => {
    const mapped = mapLegacyCategoryToId(evt.category);
    return {
      ...evt,
      categoryId: mapped.id,
      category: mapped.name,
      featured: idx === 1, // Vesak featured as initial demonstration example
      recurrence: 'none',
      updatedAt: SEED_TIMESTAMP,
    };
  });

  const galleryImages: ManagedGalleryImage[] = GALLERY_IMAGES.map((img, idx) => ({
    id: img.id,
    albumId: mapGalleryCategoryToAlbumId(img.category),
    imageUrl: img.imageUrl,
    thumbnailUrl: img.thumbnailUrl,
    alt: img.alt,
    title: img.title,
    caption: img.caption,
    category: img.category,
    aspect: img.aspect,
    order: idx,
    source: img.source,
    licensingStatus: img.licensingStatus,
    isIllustrativePlaceholder: img.isIllustrativePlaceholder,
    createdAt: SEED_TIMESTAMP,
  }));

  return {
    schemaVersion: CMS_SCHEMA_VERSION,
    events,
    eventCategories: DEFAULT_EVENT_CATEGORIES.map((c) => ({...c})),
    galleryAlbums: DEFAULT_GALLERY_ALBUMS.map((a) => ({...a})),
    galleryImages,
    templeInfo: createSeedTempleInfo(),
    contactSocialLinks: createSeedContactSocialLinks(),
    websiteSettings: createSeedWebsiteSettings(),
  };
}
