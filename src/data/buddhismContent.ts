import {TEMPLE_IMAGES} from './siteConfig';

export interface PhilosophyChapter {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  paragraphs: string[];
  keyPoints?: {label: string; detail: string}[];
  reflectionNote?: string;
  imageUrl?: string;
  imageCaption?: string;
  relatedIds: string[];
}

export const BUDDHISM_CHAPTERS: PhilosophyChapter[] = [
  {
    id: 'understanding-buddhism',
    number: '01',
    title: 'Understanding Buddhism',
    subtitle: 'A path of insight, ethical living, and inner awakening',
    summary:
      'Buddhism is a spiritual tradition and way of life grounded in direct understanding of the human mind, compassion for all beings, and freedom from unnecessary suffering.',
    paragraphs: [
      'Originating in northern India more than two and a half millennia ago, Buddhism grew out of the awakening of Siddhartha Gautama — known to the world as the Buddha, meaning "the Awakened One." Across centuries and cultures, his teachings spread throughout Asia and around the world, giving rise to rich traditions including Theravada, Mahayana, and Vajrayana.',
      'While expressions, rituals, and philosophical emphases vary thoughtfully across traditions and communities, Buddhists generally share a deep commitment to seeing reality clearly, reducing harm, and cultivating wisdom and kindness. Rather than asking for blind belief, the teachings invite personal inquiry, patient practice, and direct verification in one’s own lived experience.',
    ],
    keyPoints: [
      {
        label: 'The Three Jewels (Triratna)',
        detail:
          'Practitioners take refuge in the Buddha (the awakened teacher and potential for awakening), the Dharma (the teachings and truth of how things are), and the Sangha (the community of practitioners supporting one another).',
      },
      {
        label: 'Living Inquiry',
        detail:
          'Buddhist study pairs careful reflection with daily conduct — observing how attachment, aversion, and confusion shape our experience, and how clarity releases them.',
      },
    ],
    imageUrl: TEMPLE_IMAGES.goldenBuddhaAltar,
    imageCaption:
      'Illustrative sanctuary imagery representing the stillness and dignity of the awakened mind.',
    relatedIds: ['life-of-buddha', 'four-noble-truths', 'mahayana-buddhism'],
  },
  {
    id: 'life-of-buddha',
    number: '02',
    title: 'The Life of Gautama Buddha',
    subtitle: 'From sheltered prince to compassionate teacher',
    summary:
      'The story of Siddhartha Gautama reveals how an honest encounter with aging, illness, and impermanence inspired a Middle Way of awakening.',
    paragraphs: [
      'Historical accounts and Buddhist tradition describe Siddhartha Gautama as being born into the Shakya clan in Lumbini (in present-day Nepal). Raised in comfort and shielded from hardship, he was profoundly moved when he encountered four sights beyond the palace walls: an aging person, a person suffering from illness, a funeral procession, and a serene spiritual seeker.',
      'Moved by compassion and an urgent desire to understand whether freedom from suffering was possible, Siddhartha left his privileged life to study with renowned meditation masters and practice intense austerity. Realizing that neither sensory indulgence nor harsh self-denial led to true liberation, he discovered the Middle Way — a balanced path of nourishment, discipline, and clear contemplation.',
      'Seated beneath the Bodhi tree in Bodh Gaya, he attained deep awakening, directly perceiving the interdependent nature of existence and the roots of suffering. For the remaining forty-five years of his life, he walked across northern India sharing the Dharma openly with people from every walk of life.',
    ],
    reflectionNote:
      'Across Buddhist traditions, the Buddha is revered not as a distant creator, but as an awakened guide whose life demonstrates that wisdom and liberation are attainable through dedicated practice.',
    relatedIds: ['four-noble-truths', 'noble-eightfold-path', 'wisdom-enlightenment'],
  },
  {
    id: 'four-noble-truths',
    number: '03',
    title: 'The Four Noble Truths',
    subtitle: 'The foundational framework of Buddhist insight',
    summary:
      'Often compared to a physician’s diagnosis, the Four Noble Truths examine the reality of human dissatisfaction, trace its inner causes, affirm that peace is possible, and outline the path forward.',
    paragraphs: [
      'In his first discourse following awakening, the Buddha articulated the Four Noble Truths. Rather than a pessimistic worldview, this teaching offers a clear, compassionate lens for understanding why life feels fragile and how genuine ease can be cultivated.',
    ],
    keyPoints: [
      {
        label: '1. The Truth of Suffering (Dukkha)',
        detail:
          'Life naturally includes birth, aging, illness, loss, and the quiet restlessness that arises when we cling to changing things as though they were permanent.',
      },
      {
        label: '2. The Origin of Suffering (Samudaya)',
        detail:
          'Suffering is deepened not merely by external circumstances, but by craving, grasping, resistance, and misperception of how things truly exist.',
      },
      {
        label: '3. The Cessation of Suffering (Nirodha)',
        detail:
          'When craving and confusion are gently understood and released, a profound inner freedom and unshakeable peace — Nirvana — becomes possible.',
      },
      {
        label: '4. The Path Leading to Cessation (Magga)',
        detail:
          'This freedom is realized through practical, ethical, and contemplative cultivation: the Noble Eightfold Path.',
      },
    ],
    relatedIds: ['noble-eightfold-path', 'karma-ethics', 'everyday-life'],
  },
  {
    id: 'noble-eightfold-path',
    number: '04',
    title: 'The Noble Eightfold Path',
    subtitle: 'Eight interconnected practices of wisdom, ethics, and mental cultivation',
    summary:
      'The Noble Eightfold Path is not a rigid ladder climbed one rung at a time, but eight mutually supporting qualities practiced together in daily life.',
    paragraphs: [
      'Traditionally grouped into three trainings — Wisdom (Prajna), Ethical Conduct (Sila), and Mental Cultivation (Samadhi) — the Eightfold Path translates philosophical insight into how we speak, earn a living, focus our minds, and care for others.',
    ],
    keyPoints: [
      {
        label: 'Right View & Right Intention (Wisdom)',
        detail:
          'Seeing cause, effect, and impermanence clearly while orienting the heart toward renunciation of greed, goodwill, and non-harming.',
      },
      {
        label: 'Right Speech, Right Action & Right Livelihood (Ethics)',
        detail:
          'Communicating truthfully and kindly, acting with integrity and restraint from harm, and sustaining oneself in ways that respect life and dignity.',
      },
      {
        label: 'Right Effort, Right Mindfulness & Right Concentration (Meditation)',
        detail:
          'Nurturing wholesome states of mind, paying steady non-judgmental attention to body and mind, and developing calm, unified awareness.',
      },
    ],
    imageUrl: TEMPLE_IMAGES.meditationHall,
    imageCaption:
      'Illustrative meditation hall space reflecting the union of stillness, discipline, and mindful presence.',
    relatedIds: ['four-noble-truths', 'mindfulness-meditation', 'karma-ethics'],
  },
  {
    id: 'compassion-loving-kindness',
    number: '05',
    title: 'Compassion and Loving-Kindness',
    subtitle: 'Opening the heart through the Four Immeasurables',
    summary:
      'Compassion (Karuna) and loving-kindness (Metta) lie at the living centre of Buddhist practice, guiding how practitioners relate to themselves, their families, and the wider world.',
    paragraphs: [
      'In Buddhist teaching, wisdom and compassion are often likened to the two wings of a bird: insight without warmth becomes detached, while goodwill without clarity can become overwhelmed. Together, they sustain an open, courageous heart.',
      'Practitioners cultivate four boundless qualities known as the Brahma-viharas, or Four Immeasurables: loving-kindness (wishing genuine well-being for all beings), compassion (responding tenderly to suffering), empathetic joy (delighting in the happiness and goodness of others), and equanimity (maintaining balanced, steady care through life’s changing seasons).',
    ],
    reflectionNote:
      'In Vietnamese Mahayana temples, the Bodhisattva Avalokiteshvara (Quan Thế Âm Bồ Tát) is deeply venerated as the embodiment of attentive, limitless compassion who listens to the cries of the world.',
    relatedIds: ['mahayana-buddhism', 'everyday-life', 'karma-ethics'],
  },
  {
    id: 'mindfulness-meditation',
    number: '06',
    title: 'Mindfulness and Meditation',
    subtitle: 'Training the mind in clarity, calm, and presence',
    summary:
      'Meditation is the steady art of befriending the mind — learning to pause, observe thoughts without being swept away, and rest in lucid awareness.',
    paragraphs: [
      'Many newcomers imagine meditation as forcing the mind to become completely blank. In Buddhist practice, meditation is gentler and more honest: it begins by noticing the breath, bodily sensations, emotions, and passing thoughts with patience and curiosity.',
      'Traditional training balances calm-abiding (Samatha), which settles restlessness and steadies attention, with insight contemplation (Vipassana), which illuminates impermanence and interdependence. In Vietnamese Buddhist communities, seated meditation is often harmonized with mindful walking, chanting, and recollection of the Buddha’s name.',
    ],
    keyPoints: [
      {
        label: 'Breath Awareness',
        detail:
          'Returning gently to the natural rhythm of breathing anchors awareness in the present moment rather than regret about the past or anxiety about the future.',
      },
      {
        label: 'Mindfulness Beyond the Cushion',
        detail:
          'Washing dishes, walking through the park, or listening attentively to a loved one can each become an expression of meditation.',
      },
    ],
    relatedIds: ['noble-eightfold-path', 'everyday-life', 'wisdom-enlightenment'],
  },
  {
    id: 'karma-ethics',
    number: '07',
    title: 'Karma and Ethical Living',
    subtitle: 'Understanding intention, responsibility, and wholesome action',
    summary:
      'Rather than fatalism or punishment, karma refers to the natural principle of intentional action — how our thoughts, words, and deeds shape our character and the world around us.',
    paragraphs: [
      'The Sanskrit word karma simply means "action," specifically action motivated by volition or intention. Every choice rooted in generosity, patience, and honesty plants seeds of trust and inner steadiness; choices driven by anger, greed, or carelessness tend to ripple outward in distress.',
      'Because karma is dynamic rather than fixed destiny, Buddhist ethics emphasize responsibility and renewal. In every present moment, we have the capacity to choose wiser speech, repair harm where possible, and live according to guiding ethical principles.',
    ],
    keyPoints: [
      {
        label: 'The Five Precepts (Lay Ethical Guidelines)',
        detail:
          'Many lay Buddhists voluntarily train in five commitments: refraining from harming living beings, refraining from taking what is not given, practicing responsible and respectful relationships, cultivating truthful and harmonious speech, and avoiding intoxicants that cloud mindfulness.',
      },
    ],
    relatedIds: ['noble-eightfold-path', 'compassion-loving-kindness', 'everyday-life'],
  },
  {
    id: 'wisdom-enlightenment',
    number: '08',
    title: 'Wisdom and the Path to Enlightenment',
    subtitle: 'Seeing impermanence and interdependence clearly',
    summary:
      'Buddhist wisdom (Prajna) is the direct realization that all phenomena arise in mutual dependence and change moment by moment.',
    paragraphs: [
      'Much of human distress comes from treating temporary experiences, roles, and possessions as solid and unchanging. Wisdom invites us to look closely at three universal characteristics observed in Buddhist contemplation: impermanence (Anicca), the unsatisfactoriness of clinging (Dukkha), and non-self or interdependence (Anatta).',
      'Seeing interdependence does not diminish the value of life — it reveals how intimately connected we are with our families, communities, and the natural world. As rigid self-centred grasping softens, a quiet spaciousness and authentic freedom emerge.',
    ],
    imageUrl: TEMPLE_IMAGES.lotusGarden,
    imageCaption:
      'Illustrative lotus blossoms — a timeless Buddhist emblem of awakening emerging cleanly from muddy water.',
    relatedIds: ['understanding-buddhism', 'mahayana-buddhism', 'four-noble-truths'],
  },
  {
    id: 'mahayana-buddhism',
    number: '09',
    title: 'Mahayana Buddhism',
    subtitle: 'The Great Vehicle and Vietnamese Buddhist heritage',
    summary:
      'Mahayana Buddhism — the broad tradition that deeply shaped Vietnamese spiritual life — emphasizes universal compassion, the Bodhisattva ideal, and the shared potential for awakening within all beings.',
    paragraphs: [
      'Meaning "Great Vehicle," Mahayana Buddhism flourished across East Asia, including Vietnam, China, Korea, and Japan. In Vietnamese cultural history, Buddhist practice naturally blended meditative insight (Thiền / Zen), Pure Land devotion (Tịnh Độ), sutra chanting, filial gratitude, and community hospitality.',
      'At the heart of Mahayana practice stands the Bodhisattva aspiration: seeking wisdom and awakening not solely for oneself, but in service of relieving the suffering of all sentient beings. Practitioners cultivate the Six Perfections (Paramitas) — generosity, ethical discipline, patience, joyful diligence, meditative stillness, and liberating wisdom.',
      'While Hai Duc Buddhist Pagoda serves within the Vietnamese Mahayana Buddhist community in Regina, specific temple liturgies and teaching emphases may vary across individual pagodas; visitors are warmly invited to connect with the temple to learn about its current practices.',
    ],
    relatedIds: ['compassion-loving-kindness', 'wisdom-enlightenment', 'understanding-buddhism'],
  },
  {
    id: 'everyday-life',
    number: '10',
    title: 'Applying Buddhist Teachings in Everyday Life',
    subtitle: 'Bringing temple stillness home',
    summary:
      'Buddhist practice is ultimately lived not only inside a sanctuary hall, but in ordinary moments of work, family life, speech, and community care.',
    paragraphs: [
      'A pagoda offers a peaceful refuge where one can step back from daily noise, bow in gratitude, and reconnect with what matters most. Yet the true measure of practice is how gently we carry that steadiness back into daily responsibilities.',
      'Simple daily habits — pausing for three calm breaths before answering in frustration, speaking with care, offering quiet generosity without expecting praise, or reflecting with gratitude at the close of the day — gradually transform ordinary routines into a path of awakening.',
    ],
    keyPoints: [
      {
        label: 'Pause Before Reacting',
        detail:
          'Notice a strong emotion as it arises, feel the breath, and choose a response rooted in clarity rather than impulse.',
      },
      {
        label: 'Practice Everyday Generosity (Dana)',
        detail:
          'Generosity includes not only material giving, but offering time, patient listening, forgiveness, and encouragement.',
      },
      {
        label: 'Cultivate Gratitude',
        detail:
          'Remember the countless people, elders, and natural conditions that sustain each meal and each day.',
      },
    ],
    relatedIds: ['mindfulness-meditation', 'compassion-loving-kindness', 'karma-ethics'],
  },
];

export const HOMEPAGE_PHILOSOPHY_HIGHLIGHTS = [
  {
    id: 'life-of-buddha',
    title: 'The Life of Gautama Buddha',
    description:
      'Discover how Siddhartha Gautama’s search for meaning led to the Middle Way and a timeless path of awakening.',
  },
  {
    id: 'four-noble-truths',
    title: 'The Four Noble Truths',
    description:
      'A compassionate diagnosis of human dissatisfaction, its inner causes, and the genuine possibility of lasting peace.',
  },
  {
    id: 'noble-eightfold-path',
    title: 'The Noble Eightfold Path',
    description:
      'Eight harmonious practices weaving together clear view, ethical speech and action, mindfulness, and stillness.',
  },
  {
    id: 'compassion-loving-kindness',
    title: 'Compassion & Loving-Kindness',
    description:
      'Cultivating boundless goodwill, tenderness toward suffering, shared joy, and balanced equanimity for all beings.',
  },
  {
    id: 'mindfulness-meditation',
    title: 'Mindfulness & Meditation',
    description:
      'Gentle training in breath awareness and calm presence that steadies the heart both on and off the cushion.',
  },
  {
    id: 'everyday-life',
    title: 'Wisdom & Everyday Practice',
    description:
      'Bringing ethical living, gratitude, and quiet discernment into family life, work, and community service.',
  },
];
