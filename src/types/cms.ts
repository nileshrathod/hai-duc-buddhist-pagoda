import type {EventCalendarSchedule, EventStatusLabel} from '../data/eventsData';

export const CMS_SCHEMA_VERSION = 1;

export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

export type CategoryColorKey =
  | 'gold'
  | 'sage'
  | 'crimson'
  | 'indigo'
  | 'teal'
  | 'bronze'
  | 'stone';

export interface EventCategoryItem {
  id: string;
  name: string;
  colorKey: CategoryColorKey;
  description?: string;
}

export type EventRecurrence = 'none' | 'weekly' | 'monthly' | 'annual';

export interface ManagedTempleEvent {
  id: string;
  slug: string;
  title: string;
  categoryId: string;
  /** Denormalized display label kept synchronized with categoryId */
  category: string;
  timeframe: 'upcoming' | 'past';
  eventStatus: EventStatusLabel;
  featured: boolean;
  recurrence: EventRecurrence;
  registrationEnabled: boolean;
  registrationDeadline?: string;
  externalInfoUrl?: string;
  maxCapacity?: number;
  dateDisplay: string;
  startTimeDisplay: string;
  endTimeDisplay: string;
  venue: string;
  address: string;
  summary: string;
  fullDescription: string[];
  whatToExpect: string[];
  preparationInstructions: string[];
  registrationRequirements: string;
  accessibilityInfo: string;
  /** Built-in asset URL or external image URL */
  imageUrl?: string;
  /** IndexedDB media_blobs key when uploaded locally in the browser */
  imageMediaId?: string;
  imageAlt?: string;
  calendarSchedule: EventCalendarSchedule;
  isSampleDemo: boolean;
  confirmationNote: string;
  updatedAt: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  description: string;
  coverImageId?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ManagedGalleryImage {
  id: string;
  albumId: string;
  /** Built-in asset URL or external URL when not stored as a local IndexedDB blob */
  imageUrl?: string;
  thumbnailUrl?: string;
  /** IndexedDB media_blobs key for locally uploaded photographs */
  mediaId?: string;
  alt: string;
  title: string;
  caption: string;
  category: string;
  aspect: 'landscape' | 'portrait';
  order: number;
  source: string;
  licensingStatus: string;
  isIllustrativePlaceholder: boolean;
  createdAt: string;
}

export interface TempleInfoData {
  name: string;
  shortName: string;
  traditionContext: string;
  shortIntro: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  templeHistory: string;
  templeHistoryIsPlaceholder: boolean;
  buddhismIntro: string;
  address: {
    street: string;
    city: string;
    province: string;
    provinceCode: string;
    postalCode: string;
    country: string;
    fullSingleLine: string;
  };
  phoneDisplay: string;
  phoneHref: string;
  publicEmail: string;
  publicEmailPlaceholderNote: string;
  openingHours: string;
  openingHoursPlaceholderNote: string;
  googleMapsListingUrl: string;
  googleMapsDirectionsUrl: string;
  mapsQuery: string;
  visitorInstructions: string;
  footerText: string;
  copyrightText: string;
  updatedAt: string;
}

export type ContactLinkType =
  | 'phone'
  | 'email'
  | 'address'
  | 'google-maps'
  | 'google-maps-directions'
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'other';

export type LinkPlacement = 'header' | 'footer' | 'contact' | 'visit' | 'home';

export interface ContactSocialLinkItem {
  id: string;
  type: ContactLinkType;
  label: string;
  value: string;
  url: string;
  enabled: boolean;
  order: number;
  placements: LinkPlacement[];
  notes?: string;
}

export interface WebsiteSettingsData {
  defaultTheme: ThemePreference;
  announcementEnabled: boolean;
  announcementTitle: string;
  announcementText: string;
  announcementLinkLabel: string;
  announcementLinkTo: string;
  galleryDesktopColumns: 3 | 4;
  galleryShowCaptions: boolean;
  galleryShowAlbumTabs: boolean;
  calendarDefaultView: 'month' | 'list';
  calendarWeekStartsOn: 0 | 1;
  showPrototypeFooterNotice: boolean;
  updatedAt: string;
}

export interface SiteDataSnapshot {
  schemaVersion: number;
  events: ManagedTempleEvent[];
  eventCategories: EventCategoryItem[];
  galleryAlbums: GalleryAlbum[];
  galleryImages: ManagedGalleryImage[];
  templeInfo: TempleInfoData;
  contactSocialLinks: ContactSocialLinkItem[];
  websiteSettings: WebsiteSettingsData;
}

export interface StoredMediaRecord {
  id: string;
  fileName: string;
  mimeType: string;
  size: number;
  blob: Blob;
  createdAt: string;
}

export interface SerializedMediaEntry {
  id: string;
  fileName: string;
  mimeType: string;
  size: number;
  dataUrl: string;
  createdAt: string;
}

export interface SiteExportBundle {
  format: 'hai-duc-pagoda-site-export';
  schemaVersion: number;
  exportedAt: string;
  includesMediaBlobs: boolean;
  data: SiteDataSnapshot;
  media?: SerializedMediaEntry[];
}
