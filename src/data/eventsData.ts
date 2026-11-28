import {TEMPLE_IMAGES, VERIFIED_TEMPLE_INFO} from './siteConfig';

export type EventCategory =
  | 'All'
  | 'Buddhist Festival'
  | 'Meditation & Reflection'
  | 'Community Gathering';

export type EventStatusLabel =
  | 'Upcoming'
  | 'Registration Open'
  | 'Registration Closed'
  | 'Full'
  | 'Past Event';

export interface EventCalendarSchedule {
  /** Local start date-time in America/Regina (YYYY-MM-DDTHH:mm:ss) */
  startIsoLocal: string;
  /** Local end date-time in America/Regina (YYYY-MM-DDTHH:mm:ss) */
  endIsoLocal: string;
  /** Saskatchewan uses Central Standard Time (UTC-6) year-round without DST */
  timezone: 'America/Regina';
  /** True when the calendar entry uses a demonstration placeholder date */
  isDemoSchedule: boolean;
}

export interface TempleEvent {
  id: string;
  slug: string;
  title: string;
  category: Exclude<EventCategory, 'All'>;
  timeframe: 'upcoming' | 'past';
  eventStatus: EventStatusLabel;
  registrationEnabled: boolean;
  registrationDeadline?: string;
  /** Only populated when a live backend tracks confirmed capacity */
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
  imageUrl?: string;
  imageAlt?: string;
  calendarSchedule: EventCalendarSchedule;
  isSampleDemo: boolean;
  confirmationNote: string;
}

export const EVENT_CATEGORIES: EventCategory[] = [
  'All',
  'Buddhist Festival',
  'Meditation & Reflection',
  'Community Gathering',
];

const TEMPLE_VENUE = VERIFIED_TEMPLE_INFO.name;
const TEMPLE_ADDRESS = VERIFIED_TEMPLE_INFO.address.fullSingleLine;

/**
 * Centralized event catalog.
 * Currently contains clearly labeled demonstration examples prepared for review
 * by Hai Duc Buddhist Pagoda. Administrators can replace these entries with
 * confirmed schedules and set `isSampleDemo: false` once approved.
 */
export const SAMPLE_EVENTS: TempleEvent[] = [
  {
    id: 'evt-quiet-sitting',
    slug: 'quiet-sitting-and-breath-mindfulness',
    title: 'Quiet Sitting & Breath Mindfulness Gathering',
    category: 'Meditation & Reflection',
    timeframe: 'upcoming',
    eventStatus: 'Registration Open',
    registrationEnabled: true,
    registrationDeadline: 'Sample RSVP preview — confirm actual schedule by phone',
    dateDisplay: 'Sunday, May 16, 2027 (Sample Demonstration Date)',
    startTimeDisplay: '2:00 PM',
    endTimeDisplay: '3:30 PM',
    venue: TEMPLE_VENUE,
    address: TEMPLE_ADDRESS,
    summary:
      'An introductory afternoon of breath awareness, gentle silent sitting, mindful walking, and calm Dharma reflection suitable for both newcomers and returning practitioners.',
    fullDescription: [
      'This demonstration listing illustrates how Hai Duc Buddhist Pagoda can welcome Regina residents to quiet mindfulness and meditation practice. The gathering is designed to offer an unhurried pause from weekly busyness in a calm, supportive sanctuary setting.',
      'Guided reflections introduce relaxed posture, natural breathing awareness, and gentle observation of passing thoughts without judgment. Sessions balance two quiet sitting periods with slow mindful walking and brief closing reflections on bringing steadiness into everyday life.',
    ],
    whatToExpect: [
      'Warm welcome and brief orientation for first-time visitors to the sanctuary hall.',
      'Two 20-minute periods of calm breath meditation separated by gentle mindful walking.',
      'Short introductory Dharma reflection on mindfulness in daily family and work life.',
      'Quiet tea and opportunity to ask respectful questions after the sitting concludes.',
    ],
    preparationInstructions: [
      'Wear modest, loose, and comfortable clothing covering shoulders and knees.',
      'Bring clean socks, as outdoor footwear is traditionally removed at the temple entrance.',
      'Arrive 10 minutes early so you have time to settle in quietly before the bell sounds.',
      'Silence mobile phones prior to entering the sanctuary space.',
    ],
    registrationRequirements:
      'Registration is currently shown in demonstration mode only. Please phone Hai Duc Buddhist Pagoda at 306-565-0539 to confirm whether meditation sessions are scheduled and whether advance notice is requested.',
    accessibilityInfo:
      'Chair seating may be requested if sitting on floor cushions is uncomfortable. Please call 306-565-0539 ahead of your visit to confirm entrance accessibility and seating options.',
    imageUrl: TEMPLE_IMAGES.meditationHall,
    imageAlt: 'Illustrative sunlit wooden meditation hall with neatly arranged linen cushions and a bronze singing bowl',
    calendarSchedule: {
      startIsoLocal: '2027-05-16T14:00:00',
      endIsoLocal: '2027-05-16T15:30:00',
      timezone: 'America/Regina',
      isDemoSchedule: true,
    },
    isSampleDemo: true,
    confirmationNote:
      'Unconfirmed demonstration sample — official date, time, and availability must be confirmed directly with Hai Duc Buddhist Pagoda.',
  },
  {
    id: 'evt-vesak-observance',
    slug: 'vesak-buddhas-birthday-observance',
    title: 'Vesak — Buddha’s Birthday Observance',
    category: 'Buddhist Festival',
    timeframe: 'upcoming',
    eventStatus: 'Registration Open',
    registrationEnabled: true,
    registrationDeadline: 'Sample RSVP preview — confirm official festival date by phone',
    dateDisplay: 'Saturday, May 22, 2027 (Sample Demonstration Date)',
    startTimeDisplay: '10:00 AM',
    endTimeDisplay: '2:00 PM',
    venue: TEMPLE_VENUE,
    address: TEMPLE_ADDRESS,
    summary:
      'A demonstration example of the traditional Vesak gathering honouring the birth, enlightenment, and passing of Shakyamuni Buddha with chanting, flower offerings, and shared community reflection.',
    fullDescription: [
      'Vesak (Phật Đản) is one of the most cherished observances in the Vietnamese Mahayana Buddhist calendar, commemorating the birth, awakening, and parinirvana of Shakyamuni Buddha. This sample event illustrates how major seasonal festivals can be presented on the website.',
      'Traditional observances include ceremonial chanting, floral and lantern offerings, and the symbolic Bathing of the Baby Buddha ritual — a contemplative gesture reminding practitioners to purify the mind of greed, anger, and confusion.',
    ],
    whatToExpect: [
      'Traditional Vietnamese Mahayana chanting and opening prayers for peace and harmony.',
      'Bathing of the Baby Buddha ceremony symbolizing renewal and clarity of heart.',
      'Flower and candle offerings at the main sanctuary altar.',
      'Warm intergenerational community hospitality (vegetarian fellowship subject to temple confirmation).',
    ],
    preparationInstructions: [
      'Modest, respectful clothing is appreciated; traditional áo dài or simple semi-formal attire is common during festivals.',
      'Remove outdoor shoes at the entrance before stepping into the main sanctuary.',
      'Please ask permission before taking photographs during formal chanting ceremonies.',
    ],
    registrationRequirements:
      'This registration flow is a prototype demonstration. Major Buddhist festivals are often open to drop-in respectful visitors, though confirming attendance by phone (306-565-0539) helps when community meals are planned.',
    accessibilityInfo:
      'Elders and guests needing seated accommodation are warmly supported. Please contact the temple at 306-565-0539 to inquire about entry access and parking along Cameron Street.',
    imageUrl: TEMPLE_IMAGES.lanternFestival,
    imageAlt: 'Illustrative evening pagoda courtyard illuminated by warm glowing lotus lanterns',
    calendarSchedule: {
      startIsoLocal: '2027-05-22T10:00:00',
      endIsoLocal: '2027-05-22T14:00:00',
      timezone: 'America/Regina',
      isDemoSchedule: true,
    },
    isSampleDemo: true,
    confirmationNote:
      'Unconfirmed demonstration sample — official Vesak date and ceremonial schedule to be confirmed by Hai Duc Buddhist Pagoda.',
  },
  {
    id: 'evt-community-tea-dharma',
    slug: 'community-tea-and-introduction-to-buddhism',
    title: 'Community Tea & Introduction to Buddhist Teachings',
    category: 'Community Gathering',
    timeframe: 'upcoming',
    eventStatus: 'Upcoming',
    registrationEnabled: true,
    registrationDeadline: 'Sample RSVP preview — confirm schedule with temple',
    dateDisplay: 'Saturday, June 12, 2027 (Sample Demonstration Date)',
    startTimeDisplay: '10:30 AM',
    endTimeDisplay: '12:00 PM',
    venue: TEMPLE_VENUE,
    address: TEMPLE_ADDRESS,
    summary:
      'An open community welcome introducing visitors in Regina to Vietnamese Mahayana Buddhist heritage, sanctuary symbolism, and foundational teachings such as the Four Noble Truths.',
    fullDescription: [
      'Designed as an example of community outreach and interfaith hospitality, this sample gathering illustrates how neighbours, students, and families in Regina can learn about Buddhist philosophy in a welcoming setting.',
      'Participants explore the meaning behind temple symbolism — lotus flowers, candles, incense, and Buddha statues — followed by an approachable conversation on mindfulness, compassion, and ethical living over warm tea.',
    ],
    whatToExpect: [
      'Guided introduction to Buddhist sanctuary etiquette and symbolic altar offerings.',
      'Accessible overview of the Four Noble Truths and Noble Eightfold Path.',
      'Open Q&A and quiet tea fellowship with community volunteers.',
    ],
    preparationInstructions: [
      'No prior knowledge of Buddhism or Vietnamese language is needed.',
      'Dress modestly and comfortably; footwear is removed upon entering worship areas.',
      'Bring curiosity and an open, respectful spirit.',
    ],
    registrationRequirements:
      'Demonstration registration only — no booking is sent to the temple. Call 306-565-0539 to inquire about arranging a respectful group or individual visit.',
    accessibilityInfo:
      'Please telephone 306-565-0539 prior to visiting if you have mobility or seating considerations so temple hosts can assist.',
    imageUrl: TEMPLE_IMAGES.heroPagoda,
    imageAlt: 'Illustrative Vietnamese Buddhist pagoda exterior and tranquil stone courtyard with lotus pond',
    calendarSchedule: {
      startIsoLocal: '2027-06-12T10:30:00',
      endIsoLocal: '2027-06-12T12:00:00',
      timezone: 'America/Regina',
      isDemoSchedule: true,
    },
    isSampleDemo: true,
    confirmationNote:
      'Unconfirmed demonstration sample — official open-house sessions and schedules to be confirmed by Hai Duc Buddhist Pagoda.',
  },
  {
    id: 'evt-vu-lan-festival',
    slug: 'vu-lan-day-of-filial-piety-and-gratitude',
    title: 'Vu Lan — Day of Filial Piety & Gratitude',
    category: 'Buddhist Festival',
    timeframe: 'past',
    eventStatus: 'Past Event',
    registrationEnabled: false,
    dateDisplay: 'Seventh Lunar Month (Sample Past Archive Entry)',
    startTimeDisplay: '9:30 AM',
    endTimeDisplay: '1:00 PM',
    venue: TEMPLE_VENUE,
    address: TEMPLE_ADDRESS,
    summary:
      'An illustrative archive entry reflecting the deeply cherished Vietnamese Buddhist observance of Vu Lan, dedicated to honouring parents, ancestors, and all beings who nurture our lives.',
    fullDescription: [
      'Observed on the fifteenth day of the seventh lunar month, Vu Lan (Ullambana) is among the most heartfelt traditions in Vietnamese Buddhist communities worldwide. Families gather to express gratitude toward living parents and dedicate merit to departed loved ones.',
      'A signature custom of Vu Lan is the Rose Ceremony (Bông Hồng Cài Áo), in which attendees gently pin a red or pink rose in appreciation of living parents, or a white rose in loving remembrance of parents who have passed.',
    ],
    whatToExpect: [
      'Chanting of gratitude sutras and prayers dedicating merit to ancestors.',
      'Traditional Rose Ceremony honouring parents and elders.',
      'Community vegetarian lunch prepared in a spirit of service and remembrance.',
    ],
    preparationInstructions: [
      'This past archive example illustrates how completed seasonal observances are preserved for community reference.',
    ],
    registrationRequirements:
      'Registration is closed for past archive entries. Please check upcoming announcements or telephone 306-565-0539 for next year’s lunar observance.',
    accessibilityInfo:
      'Contact Hai Duc Buddhist Pagoda at 306-565-0539 for visitor accessibility information.',
    imageUrl: TEMPLE_IMAGES.incenseCeremony,
    imageAlt: 'Illustrative antique bronze incense censer with rising wisps of incense smoke and warm lanterns',
    calendarSchedule: {
      startIsoLocal: '2026-08-27T09:30:00',
      endIsoLocal: '2026-08-27T13:00:00',
      timezone: 'America/Regina',
      isDemoSchedule: true,
    },
    isSampleDemo: true,
    confirmationNote:
      'Demonstration archive entry — illustrative content only.',
  },
  {
    id: 'evt-lunar-new-year',
    slug: 'lunar-new-year-tet-blessing-ceremony',
    title: 'Lunar New Year (Tết) Blessing Ceremony',
    category: 'Buddhist Festival',
    timeframe: 'past',
    eventStatus: 'Past Event',
    registrationEnabled: false,
    dateDisplay: 'First Lunar Month (Sample Past Archive Entry)',
    startTimeDisplay: '10:00 AM',
    endTimeDisplay: '1:30 PM',
    venue: TEMPLE_VENUE,
    address: TEMPLE_ADDRESS,
    summary:
      'An illustrative archive example of New Year prayers for peace, harmony, good health, and compassionate beginnings across the Regina community.',
    fullDescription: [
      'During Tết Nguyên Đán, Vietnamese Buddhist families traditionally visit the pagoda at the dawn of the new lunar year to offer incense, listen to peaceful chanting, and set wholesome intentions for the months ahead.',
      'This archive entry demonstrates how annual Tết observances can be documented cleanly on the website once verified by temple leadership.',
    ],
    whatToExpect: [
      'Morning chanting for peace, health, and harmony throughout the new year.',
      'Floral and incense offerings at the sanctuary altar.',
      'Warm New Year greetings shared across generations.',
    ],
    preparationInstructions: [
      'This past archive example is displayed for website prototype review.',
    ],
    registrationRequirements:
      'Registration is closed for past archive entries.',
    accessibilityInfo:
      'Contact Hai Duc Buddhist Pagoda at 306-565-0539 for visitor accessibility details.',
    imageUrl: TEMPLE_IMAGES.goldenBuddhaAltar,
    imageAlt: 'Illustrative gilded golden Buddha statue in a serene timber sanctuary hall',
    calendarSchedule: {
      startIsoLocal: '2026-02-17T10:00:00',
      endIsoLocal: '2026-02-17T13:30:00',
      timezone: 'America/Regina',
      isDemoSchedule: true,
    },
    isSampleDemo: true,
    confirmationNote:
      'Demonstration archive entry — illustrative content only.',
  },
];

export function getEventBySlug(slug: string | undefined): TempleEvent | undefined {
  if (!slug) return undefined;
  return SAMPLE_EVENTS.find((evt) => evt.slug === slug || evt.id === slug);
}
