export type AffiliateResourceCategory =
  | 'infrastructure'
  | 'ai-models'
  | 'payments'
  | 'privacy-networking';

export interface AffiliateResource {
  id: string;
  name: string;
  category: AffiliateResourceCategory;
  summary: string;
  referralUrl: string;
  directUrl: string;
  actionLabel: string;
}

/**
 * Keep referral URLs here so the website and its documentation have one
 * well-defined source of truth. Always show a clean provider URL alongside
 * the referral URL wherever practical.
 */
export const affiliateResources: AffiliateResource[] = [
  {
    id: 'racknerd',
    name: 'RackNerd',
    category: 'infrastructure',
    summary:
      'VPS hosting for self-hosted websites, relays, crawlers, nodes, and application backends.',
    referralUrl: 'https://my.racknerd.com/aff.php?aff=21380',
    directUrl: 'https://racknerd.com/',
    actionLabel: 'Visit RackNerd',
  },
  {
    id: 'nano-gpt',
    name: 'Nano-GPT',
    category: 'ai-models',
    summary:
      'An AI model platform for exploring and accessing a range of models for research and development workflows.',
    referralUrl: 'https://nano-gpt.com/r/AhJbKMxg',
    directUrl: 'https://nano-gpt.com/',
    actionLabel: 'Explore Nano-GPT',
  },
  {
    id: 'ppq-ai',
    name: 'PPQ.ai',
    category: 'ai-models',
    summary:
      'AI model and API access for developers experimenting with applications, automations, and agents.',
    referralUrl: 'https://ppq.ai/invite/949880ca',
    directUrl: 'https://ppq.ai/',
    actionLabel: 'Explore PPQ.ai',
  },
  {
    id: 'xrocket',
    name: 'xRocket',
    category: 'payments',
    summary:
      'Telegram-native wallet and payment tools for communities, bots, and Mini App experiences.',
    referralUrl:
      'https://t.me/xrocket/app?startapp=xjourney_invite_rwnr9JWZYxkjjP2',
    directUrl: 'https://t.me/xrocket/app',
    actionLabel: 'Open xRocket',
  },
  {
    id: 'nym',
    name: 'Nym VPN',
    category: 'privacy-networking',
    summary:
      'A privacy-focused VPN option for adding an encrypted network layer. A VPN does not, by itself, make a user anonymous.',
    referralUrl: 'https://nym.com/pricing?ref=aYPKAFmGpJi',
    directUrl: 'https://nym.com/pricing',
    actionLabel: 'Explore Nym VPN',
  },
];

export const referralDisclosure =
  'Some provider links on this page include referral or invite identifiers. If you choose to sign up or make a purchase through one, the project owner may receive a referral benefit. These services are optional, are not required to use 0xPrivacy, and are not endorsements or guarantees. You can choose the direct provider link to visit without the referral identifier. Review each provider’s pricing, terms, and privacy practices before using a service.';
