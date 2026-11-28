import {TEMPLE_IMAGES} from './siteConfig';

export interface TraditionSection {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  details: string[];
  imageUrl?: string;
  imageCaption?: string;
}

export interface EtiquetteGuideline {
  id: string;
  title: string;
  guidance: string;
}

export const TEMPLE_HIGHLIGHTS_HOME = [
  {
    id: 'architecture',
    category: 'Architecture',
    title: 'Traditional Pagoda Architecture',
    description:
      'Graceful roof silhouettes, natural timber, and calm spatial proportions designed to invite stillness upon arrival.',
    imageUrl: TEMPLE_IMAGES.heroPagoda,
    imageAlt: 'Illustrative traditional Vietnamese Buddhist pagoda exterior and courtyard',
    statusNote: 'General Buddhist heritage overview',
  },
  {
    id: 'statues',
    category: 'Sacred Spaces',
    title: 'Buddha Statues & Main Sanctuary',
    description:
      'Reverent images of Shakyamuni Buddha and Bodhisattvas serving as visual reminders of awakened wisdom and compassion.',
    imageUrl: TEMPLE_IMAGES.goldenBuddhaAltar,
    imageAlt: 'Illustrative gilded golden Buddha statue in a sanctuary hall',
    statusNote: 'General Buddhist heritage overview',
  },
  {
    id: 'ceremonies',
    category: 'Devotion',
    title: 'Chanting & Religious Ceremonies',
    description:
      'Sutra recitation, incense offerings, and merit dedication rooted in centuries-old Vietnamese Mahayana liturgy.',
    imageUrl: TEMPLE_IMAGES.incenseCeremony,
    imageAlt: 'Illustrative bronze incense censer with delicate smoke and silk lanterns',
    statusNote: 'Example tradition — confirm current schedule with temple',
  },
  {
    id: 'festivals',
    category: 'Observances',
    title: 'Seasonal Buddhist Festivals',
    description:
      'Joyful and contemplative observances such as Vesak, Vu Lan (Filial Piety), and Lunar New Year blessings.',
    imageUrl: TEMPLE_IMAGES.lanternFestival,
    imageAlt: 'Illustrative evening lantern festival in a pagoda courtyard',
    statusNote: 'Example tradition — confirm current schedule with temple',
  },
  {
    id: 'meditation',
    category: 'Practice',
    title: 'Meditation & Quiet Reflection',
    description:
      'Contemplative silence, breath mindfulness, and personal reflection away from the pace of everyday life.',
    imageUrl: TEMPLE_IMAGES.meditationHall,
    imageAlt: 'Illustrative sunlit wooden meditation hall with cushions and singing bowl',
    statusNote: 'Example practice — confirm availability with temple',
  },
  {
    id: 'community',
    category: 'Fellowship',
    title: 'Community & Cultural Gatherings',
    description:
      'Intergenerational warmth, hospitality, and preservation of Vietnamese Buddhist values in Regina.',
    imageUrl: TEMPLE_IMAGES.lotusGarden,
    imageAlt: 'Illustrative lotus blossoms in a quiet pagoda pond',
    statusNote: 'Community life overview',
  },
];

export const TRADITIONS_SECTIONS: TraditionSection[] = [
  {
    id: 'architecture-symbolism',
    eyebrow: 'Space & Form',
    title: 'Temple Architecture & Symbolism',
    description:
      'Vietnamese Buddhist pagodas are thoughtfully arranged to mark a gentle transition from ordinary busyness into mindful sanctuary. While physical architecture varies widely—particularly in Canadian cities where temples adapt thoughtfully to local climates and neighbourhoods—traditional motifs carry enduring meaning.',
    details: [
      'Curved roof eaves and tiered rooflines evoke harmony between earth and sky, sheltering the community beneath the Dharma.',
      'The lotus motif appears across altar carvings, lanterns, and entrance details as a reminder that purity and insight can bloom amid life’s difficulties.',
      'Bells and wooden fish drums (mõ) are traditionally sounded during liturgy to mark rhythm and awaken attentive presence.',
    ],
    imageUrl: TEMPLE_IMAGES.heroPagoda,
    imageCaption:
      'Illustrative pagoda exterior showing classical curved roofs, courtyard stone, and lotus pond.',
  },
  {
    id: 'statues-offerings',
    eyebrow: 'Sacred Art',
    title: 'Buddha Statues & Traditional Offerings',
    description:
      'Statues in a Buddhist sanctuary are not objects of superstition; they serve as contemplative focal points reflecting qualities already latent within every person—calm, clarity, generosity, and fearlessness.',
    details: [
      'Fresh flowers symbolize impermanence: fragrant and luminous today, reminding us to cherish each moment without clinging.',
      'Candles and oil lamps represent the light of wisdom dispelling confusion and ignorance.',
      'Clean water and seasonal fruit symbolize purity of heart and gratitude for the fruits of wholesome action.',
    ],
    imageUrl: TEMPLE_IMAGES.goldenBuddhaAltar,
    imageCaption:
      'Illustrative sanctuary altar displaying a gilded Shakyamuni Buddha image, white lotus flowers, and candlelight.',
  },
  {
    id: 'incense-prayer',
    eyebrow: 'Mindful Devotion',
    title: 'Incense & Quiet Prayer',
    description:
      'Lighting incense is one of the most recognizable gestures in Vietnamese Buddhist practice. As the fragrance rises softly into the hall, practitioners pause to align body, speech, and mind with gratitude and good wishes.',
    details: [
      'Hands are often joined palm-to-palm at the heart (Anjali mudra) as a sign of respect, humility, and unity.',
      'Bowing expresses letting go of rigid pride and honouring the awakened qualities represented by the Three Jewels.',
      'Customs around indoor incense use vary by facility and ventilation; visitors should follow posted guidance or ask a temple host before lighting incense.',
    ],
    imageUrl: TEMPLE_IMAGES.incenseCeremony,
    imageCaption:
      'Illustrative bronze censer with gently rising incense smoke beneath warm sanctuary lanterns.',
  },
  {
    id: 'chanting-meditation',
    eyebrow: 'Contemplative Practice',
    title: 'Chanting & Meditation',
    description:
      'Across Vietnamese Mahayana communities, vocal chanting and silent meditation complement one another. Chanting engages the breath and voice in shared rhythm, while seated meditation deepens stillness.',
    details: [
      'Sutras such as the Heart Sutra or Amitabha Sutra are traditionally chanted in Vietnamese or Sino-Vietnamese cadences, often accompanied by bronze bell and wooden drum.',
      'Silent meditation cultivates calm concentration and clear awareness of passing thoughts and feelings.',
      'Specific weekly or seasonal practices at Hai Duc Buddhist Pagoda should be confirmed directly by contacting the temple.',
    ],
    imageUrl: TEMPLE_IMAGES.meditationHall,
    imageCaption:
      'Illustrative wooden meditation hall prepared for quiet sitting and mindfulness practice.',
  },
  {
    id: 'buddhist-festivals',
    eyebrow: 'Lunar Calendar',
    title: 'Traditional Buddhist Festivals',
    description:
      'Many Vietnamese Buddhist communities observe key days on the lunar calendar—including the first and fifteenth days of each lunar month alongside major annual festivals.',
    details: [
      'Tết Nguyên Đán (Lunar New Year): Welcoming the new year with prayers for peace, harmony, and renewal.',
      'Vesak (Phật Đản): Celebrating the birth, awakening, and passing of Shakyamuni Buddha, often with lanterns and floral offerings.',
      'Vu Lan (Ullambana): A deeply moving summer observance honouring parents, ancestors, and filial gratitude.',
    ],
    imageUrl: TEMPLE_IMAGES.lanternFestival,
    imageCaption:
      'Illustrative evening lantern observance celebrating Vesak in a Vietnamese pagoda courtyard.',
  },
];

export const VISITOR_ETIQUETTE_GUIDELINES: EtiquetteGuideline[] = [
  {
    id: 'conduct',
    title: 'Respectful Conduct & Quiet Presence',
    guidance:
      'Speak softly inside sanctuary spaces, silence mobile phones before entering, and allow space for individuals who may be praying or meditating. When in doubt, simply observe quietly or ask a welcoming community member.',
  },
  {
    id: 'clothing',
    title: 'Modest Clothing & Comfort',
    guidance:
      'Wear clean, modest attire that covers shoulders and knees out of respect for the sanctuary. Loose, comfortable clothing is especially helpful if you plan to sit on floor mats or chairs during a ceremony.',
  },
  {
    id: 'footwear',
    title: 'Footwear & Entryway Customs',
    guidance:
      'In most Buddhist temples, visitors remove outdoor shoes at the entrance before stepping into the main worship hall. Clean socks are welcome, particularly during Saskatchewan winters.',
  },
  {
    id: 'photography',
    title: 'Photography Etiquette',
    guidance:
      'Always ask permission before taking photographs inside the temple hall or during ceremonies, avoid flash photography, and never photograph individuals in private prayer without their explicit consent.',
  },
  {
    id: 'altar-respect',
    title: 'Approaching the Altar',
    guidance:
      'Avoid pointing the soles of your feet toward Buddha statues when seated, refrain from touching sacred objects or offerings without invitation, and follow local guidance regarding incense or donations.',
  },
  {
    id: 'customs-note',
    title: 'Customs Vary Across Communities',
    guidance:
      'Every pagoda has its own living rhythm and local arrangements. Please reach out to Hai Duc Buddhist Pagoda at 306-565-0539 before visiting to confirm hours and any specific guidance for your visit.',
  },
];
