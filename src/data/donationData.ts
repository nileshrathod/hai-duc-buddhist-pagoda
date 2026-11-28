export interface DonationAllocationArea {
  id: string;
  title: string;
  description: string;
}

export interface DonationFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const EXAMPLE_DONATION_AMOUNTS = [25, 50, 108, 250];

export const DONATION_ALLOCATION_AREAS: DonationAllocationArea[] = [
  {
    id: 'sanctuary-upkeep',
    title: 'Sanctuary Upkeep & Utilities',
    description:
      'Maintaining a warm, safe, and welcoming pagoda space throughout Regina’s changing seasons, including heating, lighting, and building care.',
  },
  {
    id: 'ceremonies-offerings',
    title: 'Ceremonies & Altar Offerings',
    description:
      'Supporting flowers, candles, chanting texts, and traditional supplies used during seasonal Buddhist observances and memorial prayers.',
  },
  {
    id: 'community-hospitality',
    title: 'Community Hospitality & Gatherings',
    description:
      'Helping provide vegetarian meals, tea, and educational resources when community members and visitors gather.',
  },
  {
    id: 'dharma-preservation',
    title: 'Cultural & Dharma Preservation',
    description:
      'Sustaining Vietnamese Mahayana Buddhist heritage, study materials, and intergenerational learning in Saskatchewan.',
  },
];

export const DONATION_FAQ: DonationFaqItem[] = [
  {
    id: 'online-payments',
    question: 'Are online donations currently active on this website?',
    answer:
      'No. The donation controls shown on this page are demonstration-only examples built for prototype review. No payment is processed and no card or banking information is collected here.',
  },
  {
    id: 'how-to-confirm',
    question: 'How can I make an official offering to Hai Duc Buddhist Pagoda?',
    answer:
      'Please contact Hai Duc Buddhist Pagoda directly by telephone at 306-565-0539 or visit in person once visiting hours are confirmed to verify accepted offering methods.',
  },
  {
    id: 'tax-receipts',
    question: 'Are donations eligible for official tax receipts?',
    answer:
      'Charitable registration status and tax-receipt eligibility must be confirmed directly with the leadership of Hai Duc Buddhist Pagoda. This prototype makes no tax-deductibility representations.',
  },
  {
    id: 'non-monetary',
    question: 'Can I support the pagoda through volunteering or in-kind offerings?',
    answer:
      'In Buddhist tradition, generosity (Dana) encompasses time, care, and service as well as material support. Please speak with temple coordinators to learn what help is most appreciated.',
  },
];

export interface DonationProviderRequest {
  amountCad: number;
  frequency: 'one-time' | 'monthly';
  designation: string;
  donorName?: string;
  note?: string;
}

export interface DonationProviderResponse {
  mode: 'demo';
  referenceCode: string;
  message: string;
}

/**
 * Replaceable payment provider adapter interface.
 * Swap this implementation with an authorized backend checkout session
 * (e.g., Stripe Checkout or an approved Canadian charity processor) once
 * official temple banking and authorization are verified.
 */
export async function initiateDonationDemo(
  request: DonationProviderRequest
): Promise<DonationProviderResponse> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  const randomRef = Math.floor(100000 + Math.random() * 900000);
  return {
    mode: 'demo',
    referenceCode: `DEMO-${randomRef}`,
    message: `Demonstration preview recorded locally for $${request.amountCad.toFixed(2)} CAD (${request.frequency === 'monthly' ? 'Monthly example' : 'One-time example'} — ${request.designation}). No payment has been processed. Please confirm official offering methods directly with Hai Duc Buddhist Pagoda at 306-565-0539.`,
  };
}
