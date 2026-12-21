import { describe, expect, it } from 'vitest';
import { affiliateResources, referralDisclosure } from './affiliateResources';

describe('affiliate resource registry', () => {
  it('keeps the approved provider referral URLs intact', () => {
    const urls = Object.fromEntries(
      affiliateResources.map((resource) => [resource.id, resource.referralUrl]),
    );

    expect(urls).toEqual({
      racknerd: 'https://my.racknerd.com/aff.php?aff=21380',
      'nano-gpt': 'https://nano-gpt.com/r/AhJbKMxg',
      'ppq-ai': 'https://ppq.ai/invite/949880ca',
      xrocket: 'https://t.me/xrocket/app?startapp=xjourney_invite_rwnr9JWZYxkjjP2',
      nym: 'https://nym.com/pricing?ref=aYPKAFmGpJi',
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

  it('explains referral benefits and that links are optional', () => {
    expect(referralDisclosure.toLowerCase()).toContain('referral');
    expect(referralDisclosure.toLowerCase()).toContain('optional');
    expect(referralDisclosure.toLowerCase()).toContain('direct');
  });
});
