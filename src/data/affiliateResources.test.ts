import { describe, expect, it } from 'vitest';
import { affiliateResources, referralDisclosure } from './affiliateResources';

describe('affiliate resource registry', () => {
  it('keeps every approved provider referral URL intact', () => {
    const urls = Object.fromEntries(
      affiliateResources.map((resource) => [resource.id, resource.referralUrl]),
    );

    expect(urls).toEqual({
      racknerd: 'https://my.racknerd.com/aff.php?aff=21380',
      'nano-gpt': 'https://nano-gpt.com/r/AhJbKMxg',
      'ppq-ai': 'https://ppq.ai/invite/949880ca',
      xrocket: 'https://t.me/xrocket/app?startapp=xjourney_invite_rwnr9JWZYxkjjP2',
      'hot-wallet': 'https://app.hot-labs.org/link?38639732uu',
      nym: 'https://nym.com/pricing?ref=aYPKAFmGpJi',
      hipo: 'https://t.me/HipoFinanceBot/join?startapp=149087654',
      degenphone: 'https://t.me/DegenPhoneTonBot/DegenPhones?startapp=ref-C8BF8E7F1B',
      'cheaper-inference': 'https://cheaperinference.com/?ref=XfdSBRMrj8',
      'atmo-router': 'https://atmorouter.dev/?ref=ARABF0D2CC',
      treg: 'https://treg.to/?ref=danishcrypto-v742d',
      'z-ai': 'https://z.ai/subscribe?ic=5WCO5YBIUN',
      tmail: 'https://ref.tmail.ae/JZtOrw',
      storm: 'https://app.storm.tg/?ref=4A9K2By8b3',
      'ime-ads': 'https://t.me/iMe_ads_bot/app?startapp=i_149087654',
      major: 'https://t.me/major/start?startapp=149087654---',
      'swap-coffee':
        'https://swap.coffee/dex?referral=user_UQAHjLmzhJV4qeV1HmFr7_6W_v_KkO6VyOJq9UnAl8Q4jjhq',
    });
  });

  it('provides a separate clean provider URL for every referral link', () => {
    for (const resource of affiliateResources) {
      expect(new URL(resource.referralUrl).protocol).toBe('https:');
      expect(new URL(resource.directUrl).protocol).toBe('https:');
      expect(resource.directUrl).not.toBe(resource.referralUrl);
      expect(new URL(resource.directUrl).search).toBe('');
    }
  });

  it('uses unique resource IDs', () => {
    const ids = affiliateResources.map((resource) => resource.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has a matching directory section for each resource category', () => {
    const categories = new Set(affiliateResources.map((resource) => resource.category));
    expect(categories).toEqual(new Set([
      'infrastructure',
      'ai-models',
      'payments',
      'privacy-networking',
      'ton-defi',
      'telegram-apps',
      'agent-tools',
      'communications',
      'trading',
    ]));
  });

  it('explains referral benefits and that links are optional', () => {
    expect(referralDisclosure.toLowerCase()).toContain('referral');
    expect(referralDisclosure.toLowerCase()).toContain('optional');
    expect(referralDisclosure.toLowerCase()).toContain('direct');
  });
});
