export type AffiliateResourceCategory =
  | 'infrastructure'
  | 'ai-models'
  | 'payments'
  | 'privacy-networking'
  | 'ton-defi'
  | 'telegram-apps'
  | 'agent-tools'
  | 'communications'
  | 'trading';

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
    id: 'cheaper-inference',
    name: 'Cheaper Inference',
    category: 'ai-models',
    summary:
      'A pay-as-you-go AI inference API with OpenAI- and Anthropic-compatible endpoints and a live model catalogue. Check current rates and data-retention settings before sending sensitive workloads.',
    referralUrl: 'https://cheaperinference.com/?ref=XfdSBRMrj8',
    directUrl: 'https://www.cheaperinference.com/',
    actionLabel: 'Explore Cheaper Inference',
  },
  {
    id: 'atmo-router',
    name: 'Atmo Router',
    category: 'ai-models',
    summary:
      'A multi-model AI API gateway for connecting coding agents and apps to different model providers through a compatible endpoint with usage-based billing.',
    referralUrl: 'https://atmorouter.dev/?ref=ARABF0D2CC',
    directUrl: 'https://atmorouter.dev/',
    actionLabel: 'Explore Atmo Router',
  },
  {
    id: 'z-ai',
    name: 'Z.ai GLM Coding Plan',
    category: 'ai-models',
    summary:
      'A GLM coding subscription for supported coding agents, including Claude Code and Cline. Quotas, supported tools, model availability, and promotions can change; check the current plan terms.',
    referralUrl: 'https://z.ai/subscribe?ic=5WCO5YBIUN',
    directUrl: 'https://z.ai/subscribe',
    actionLabel: 'Explore GLM Coding Plan',
  },
  {
    id: 'treg',
    name: 'Treg',
    category: 'agent-tools',
    summary:
      'A catalogue and API layer for agent tools and data endpoints, designed to connect coding agents to many third-party services through one key. Check upstream providers, rate limits, privacy, and billing for each endpoint.',
    referralUrl: 'https://treg.to/?ref=danishcrypto-v742d',
    directUrl: 'https://treg.to/',
    actionLabel: 'Explore Treg',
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
    id: 'hot-wallet',
    name: 'Hot Wallet',
    category: 'payments',
    summary:
      'A wallet service from HOT Labs for interacting with the TON ecosystem. Review the wallet security model, recovery options, supported networks, fees, and permissions before connecting or funding it.',
    referralUrl: 'https://app.hot-labs.org/link?38639732uu',
    directUrl: 'https://app.hot-labs.org/',
    actionLabel: 'Open Hot Wallet',
  },
  {
    id: 'hipo',
    name: 'Hipo Finance',
    category: 'ton-defi',
    summary:
      'A TON liquid-staking protocol: stake GRAM and receive hGRAM, with variable staking rewards and additional HPO rewards through Hipo Club. Returns are not fixed or risk-free; review smart-contract, validator, liquidity, and token-price risks.',
    referralUrl: 'https://t.me/HipoFinanceBot/join?startapp=149087654',
    directUrl: 'https://t.me/HipoFinanceBot/join',
    actionLabel: 'Open Hipo',
  },
  {
    id: 'storm',
    name: 'Storm Trade',
    category: 'trading',
    summary:
      'A TON-based perpetual trading platform with leveraged markets. Leverage introduces liquidation risk and trades can lose the collateral committed; review margin, funding, fees, and liquidation rules.',
    referralUrl: 'https://app.storm.tg/?ref=4A9K2By8b3',
    directUrl: 'https://app.storm.tg/',
    actionLabel: 'Explore Storm Trade',
  },
  {
    id: 'swap-coffee',
    name: 'Swap.coffee',
    category: 'ton-defi',
    summary:
      'A decentralized token-swap interface in the TON ecosystem. Verify token contract addresses, network, routing, price impact, fees, and slippage before approving a transaction.',
    referralUrl:
      'https://swap.coffee/dex?referral=user_UQAHjLmzhJV4qeV1HmFr7_6W_v_KkO6VyOJq9UnAl8Q4jjhq',
    directUrl: 'https://swap.coffee/dex',
    actionLabel: 'Open Swap.coffee',
  },
  {
    id: 'degenphone',
    name: 'DegenPhone',
    category: 'telegram-apps',
    summary:
      'A TON-based Telegram bot for NFT-powered phone-number products. Check availability, renewal rules, identity requirements, and jurisdiction; a phone-number product does not guarantee anonymity.',
    referralUrl:
      'https://t.me/DegenPhoneTonBot/DegenPhones?startapp=ref-C8BF8E7F1B',
    directUrl: 'https://t.me/DegenPhoneTonBot/DegenPhones',
    actionLabel: 'Open DegenPhone',
  },
  {
    id: 'ime-ads',
    name: 'iMe Ads',
    category: 'telegram-apps',
    summary:
      'A Telegram Mini App for creating and managing advertising campaigns within iMe. The supplied invite message advertises a 10% first-deposit bonus; confirm eligibility and current terms in the app.',
    referralUrl: 'https://t.me/iMe_ads_bot/app?startapp=i_149087654',
    directUrl: 'https://t.me/iMe_ads_bot/app',
    actionLabel: 'Open iMe Ads',
  },
  {
    id: 'major',
    name: 'Major',
    category: 'telegram-apps',
    summary:
      'A Telegram app ecosystem featuring games, gifts, NFT-number rentals, and Business Cards for channel promotion or verification. Check current token, subscription, and renewal terms.',
    referralUrl: 'https://t.me/major/start?startapp=149087654---',
    directUrl: 'https://t.me/major/start',
    actionLabel: 'Open Major',
  },
  {
    id: 'tmail',
    name: 'Tmail',
    category: 'communications',
    summary:
      'A TON-linked Web3 email and messaging service with wallet-connected identity options. Review its security model and metadata practices before relying on it for confidential communications.',
    referralUrl: 'https://ref.tmail.ae/JZtOrw',
    directUrl: 'https://tmail.ae/',
    actionLabel: 'Explore Tmail',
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
