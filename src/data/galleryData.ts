import {TEMPLE_IMAGES} from './siteConfig';

export type GalleryCategory =
  | 'All'
  | 'Temple Architecture'
  | 'Buddha Statues'
  | 'Gardens'
  | 'Ceremonies'
  | 'Festivals'
  | 'Community';

export interface GalleryImageItem {
  id: string;
  imageUrl: string;
  thumbnailUrl: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspect: 'landscape' | 'portrait';
  source: string;
  licensingStatus: string;
  isIllustrativePlaceholder: boolean;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Temple Architecture',
  'Buddha Statues',
  'Gardens',
  'Ceremonies',
  'Festivals',
  'Community',
];

/**
 * Centralized gallery catalog.
 * Each photograph is unique (zero duplicate assets) and clearly records its
 * illustrative placeholder status so temple administrators can swap in
 * verified, authorized photographs of Hai Duc Buddhist Pagoda.
 */
export const GALLERY_IMAGES: GalleryImageItem[] = [
  {
    id: 'pagoda-courtyard-exterior',
    imageUrl: TEMPLE_IMAGES.heroPagoda,
    thumbnailUrl: TEMPLE_IMAGES.heroPagoda,
    title: 'Curved Roofs & Morning Courtyard',
    alt: 'Traditional Vietnamese Buddhist pagoda with multi-tiered curved tiled roofs, stone courtyard, and blooming lotus pond in warm morning light',
    caption:
      'Representative Vietnamese pagoda architecture illustrating curved tiled eaves, open stone courtyard, and serene lotus waters. Replaceable with authorized exterior photographs of Hai Duc Buddhist Pagoda.',
    category: 'Temple Architecture',
    aspect: 'landscape',
    source: 'Illustrative placeholder photography generated for prototype demonstration',
    licensingStatus: 'Prototype placeholder — replace with authorized temple photography prior to publication',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'gilded-shakyamuni-sanctuary',
    imageUrl: TEMPLE_IMAGES.goldenBuddhaAltar,
    thumbnailUrl: TEMPLE_IMAGES.goldenBuddhaAltar,
    title: 'Golden Shakyamuni Sanctuary Altar',
    alt: 'Gilded golden Shakyamuni Buddha statue seated in meditation on a carved lotus pedestal surrounded by white lotus blossoms and warm candlelight inside a timber sanctuary hall',
    caption:
      'A serene gilded Buddha image seated upon a lotus pedestal with fresh white lotuses and candlelight, reflecting the reverent atmosphere of a Mahayana main hall.',
    category: 'Buddha Statues',
    aspect: 'landscape',
    source: 'Illustrative placeholder photography generated for prototype demonstration',
    licensingStatus: 'Prototype placeholder — replace with authorized temple photography prior to publication',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'lotus-pond-blossoms',
    imageUrl: TEMPLE_IMAGES.lotusGarden,
    thumbnailUrl: TEMPLE_IMAGES.lotusGarden,
    title: 'Lotus Blossoms in Still Water',
    alt: 'Vertical fine-art view of pale pink and ivory lotus flowers rising from a quiet temple courtyard pond beside mossy river stones and soft pagoda eaves',
    caption:
      'In Buddhist symbolism, the lotus rises unstained from muddy water into open sunlight — an enduring emblem of clarity, resilience, and awakening.',
    category: 'Gardens',
    aspect: 'portrait',
    source: 'Illustrative placeholder photography generated for prototype demonstration',
    licensingStatus: 'Prototype placeholder — replace with authorized temple photography prior to publication',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'evening-lantern-gathering',
    imageUrl: TEMPLE_IMAGES.lanternFestival,
    thumbnailUrl: TEMPLE_IMAGES.lanternFestival,
    title: 'Twilight Lotus Lantern Observance',
    alt: 'Vertical twilight photograph of a Vietnamese Buddhist pagoda courtyard illuminated by glowing lotus lanterns during a peaceful evening festival gathering',
    caption:
      'Glowing lotus lanterns held in twilight symbolize the light of wisdom and compassion shared across generations during major Buddhist observances.',
    category: 'Festivals',
    aspect: 'portrait',
    source: 'Illustrative placeholder photography generated for prototype demonstration',
    licensingStatus: 'Prototype placeholder — replace with authorized temple photography prior to publication',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'bronze-censer-incense',
    imageUrl: TEMPLE_IMAGES.incenseCeremony,
    thumbnailUrl: TEMPLE_IMAGES.incenseCeremony,
    title: 'Incense Offering & Quiet Devotion',
    alt: 'Delicate trails of incense smoke rising from a traditional bronze censer with warm red and gold silk lanterns softly lit in a Vietnamese Buddhist temple',
    caption:
      'Offering incense is a quiet gesture of mindfulness and gratitude, inviting practitioners to let go of distraction and cultivate wholesome intention.',
    category: 'Ceremonies',
    aspect: 'landscape',
    source: 'Illustrative placeholder photography generated for prototype demonstration',
    licensingStatus: 'Prototype placeholder — replace with authorized temple photography prior to publication',
    isIllustrativePlaceholder: true,
  },
  {
    id: 'sunlit-meditation-hall',
    imageUrl: TEMPLE_IMAGES.meditationHall,
    thumbnailUrl: TEMPLE_IMAGES.meditationHall,
    title: 'Stillness in the Meditation Hall',
    alt: 'Sunlit hardwood meditation hall with neatly arranged linen meditation cushions, wooden lattice windows, a bronze singing bowl, and a single pink lotus',
    caption:
      'A calm communal space prepared for silent sitting, breathing awareness, and reflective study together as a sangha.',
    category: 'Community',
    aspect: 'landscape',
    source: 'Illustrative placeholder photography generated for prototype demonstration',
    licensingStatus: 'Prototype placeholder — replace with authorized temple photography prior to publication',
    isIllustrativePlaceholder: true,
  },
];
