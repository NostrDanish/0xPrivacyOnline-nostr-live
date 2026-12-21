# Referral and service-resource policy

This file is the documentation reference for the optional services listed on 0xPrivacy.online. The website data source of truth is `src/data/affiliateResources.ts`; the resources page is available at `/resources`.

These links are optional. They are not dependencies of 0xPrivacy, and a listing is not an endorsement, security audit, or guarantee about a provider.

## Approved service links

| Service | Appropriate context | Referral / invite URL | Direct provider URL |
|---|---|---|---|
| RackNerd | VPS hosting, self-hosted relays, crawlers, nodes, websites, and backends | [Referral link](https://my.racknerd.com/aff.php?aff=21380) | [RackNerd](https://racknerd.com/) |
| Nano-GPT | AI model access, experimentation, and model workflows | [Referral link](https://nano-gpt.com/r/AhJbKMxg) | [Nano-GPT](https://nano-gpt.com/) |
| PPQ.ai | AI APIs, applications, automations, and agents | [Invite link](https://ppq.ai/invite/949880ca) | [PPQ.ai](https://ppq.ai/) |
| xRocket | Telegram Mini Apps, wallet flows, and community payments | [Invite link](https://t.me/xrocket/app?startapp=xjourney_invite_rwnr9JWZYxkjjP2) | [xRocket](https://t.me/xrocket/app) |
| Nym VPN | VPN and privacy-networking guides | [Referral link](https://nym.com/pricing?ref=aYPKAFmGpJi) | [Nym pricing](https://nym.com/pricing) |

Keep the referral URLs exactly as supplied. The direct URLs intentionally omit the referral or invite identifier.

## Disclosure text

Use this disclosure near the first group of referral links, not hidden only in a legal page:

> Some provider links on this page include referral or invite identifiers. If you choose to sign up or make a purchase through one, the project owner may receive a referral benefit. These services are optional, are not required to use the project, and are not endorsements or guarantees. You can choose the direct provider link to visit without the referral identifier. Review each provider's pricing, terms, and privacy practices before using a service.

The website uses this text from `referralDisclosure` in `src/data/affiliateResources.ts`.

## Where each link belongs

- **RackNerd:** VPS provisioning, self-hosting, node, relay, crawler, and deployment documentation.
- **Nano-GPT:** AI model selection, model access, inference, and development workflow documentation.
- **PPQ.ai:** AI API integrations, model routing, agent, and application development documentation.
- **xRocket:** Telegram bot, Mini App, wallet, and payment integration documentation.
- **Nym VPN:** VPN, network privacy, and privacy-tool guides. Do not claim that a VPN makes someone anonymous or guarantees privacy.

## Editorial rules

1. Add a link only when the provider is genuinely relevant to the specific guide, repository, or feature.
2. Keep links contextual and neutral. Describe the service and its use; do not write "use my referral" or make the link sound mandatory.
3. Identify referral or invite links clearly. On websites, offer a clean direct-provider link alongside the referral link wherever practical.
4. Add `rel="sponsored noopener noreferrer"` to HTML anchors that use referral URLs. Use `noopener noreferrer` for direct links.
5. Do not imply a formal partnership, sponsorship, discount, endorsement, or product benefit unless it has been independently confirmed.
6. Do not add these links to unrelated READMEs, protocol specifications, standards submissions, dependency lists, or security-critical instructions.
7. Do not describe a provider as a project dependency. Always keep alternative providers and self-hosting options visible where relevant.
8. When updating a URL or adding a provider, update the registry, this document, and the registry tests together.

## README wording example

For a hosting guide, use a small optional note such as:

> **Optional hosting provider:** [RackNerd](https://my.racknerd.com/aff.php?aff=21380) (referral link; the project owner may receive a benefit). [Visit RackNerd directly](https://racknerd.com/) without the referral identifier.

For AI, payment, or VPN guides, substitute the matching provider and explain the actual use case. Do not paste the whole provider list into every README.
