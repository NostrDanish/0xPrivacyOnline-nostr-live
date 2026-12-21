# Referral and service-resource policy

This file is the documentation reference for the optional services listed on 0xPrivacy.online. The website data source of truth is `src/data/affiliateResources.ts`; the resources page is available at `/resources`.

These links are optional. They are not dependencies of 0xPrivacy, and a listing is not an endorsement, security audit, or guarantee about a provider.

## Approved service links

| Service | Appropriate context | Referral / invite URL | Direct provider URL |
|---|---|---|---|
| RackNerd | VPS hosting, self-hosted relays, crawlers, nodes, websites, and backends | [Referral link](https://my.racknerd.com/aff.php?aff=21380) | [RackNerd](https://racknerd.com/) |
| Nano-GPT | AI model access, experimentation, and model workflows | [Referral link](https://nano-gpt.com/r/AhJbKMxg) | [Nano-GPT](https://nano-gpt.com/) |
| PPQ.ai | AI APIs, applications, automations, and agents | [Invite link](https://ppq.ai/invite/949880ca) | [PPQ.ai](https://ppq.ai/) |
| Cheaper Inference | Pay-as-you-go model inference and API integrations | [Referral link](https://cheaperinference.com/?ref=XfdSBRMrj8) | [Cheaper Inference](https://www.cheaperinference.com/) |
| Atmo Router | Multi-model API routing for coding agents and apps | [Referral link](https://atmorouter.dev/?ref=ARABF0D2CC) | [Atmo Router](https://atmorouter.dev/) |
| Z.ai GLM Coding Plan | GLM subscriptions for supported coding agents | [Referral link](https://z.ai/subscribe?ic=5WCO5YBIUN) | [Z.ai plans](https://z.ai/subscribe) |
| Treg | Agent tools, data endpoints, and third-party API access | [Referral link](https://treg.to/?ref=danishcrypto-v742d) | [Treg](https://treg.to/) |
| Hot Wallet | TON wallet access and ecosystem interactions; review security and recovery options before funding | [Referral link](https://app.hot-labs.org/link?38639732uu) | [Hot Wallet](https://app.hot-labs.org/) |
| xRocket | Telegram Mini Apps, wallet flows, and community payments | [Invite link](https://t.me/xrocket/app?startapp=xjourney_invite_rwnr9JWZYxkjjP2) | [xRocket](https://t.me/xrocket/app) |
| Hipo Finance | GRAM liquid staking and Hipo Club reward tools on TON | [Invite link](https://t.me/HipoFinanceBot/join?startapp=149087654) | [Hipo bot](https://t.me/HipoFinanceBot/join) |
| Storm Trade | Perpetual trading on TON; leveraged products carry liquidation risk | [Referral link](https://app.storm.tg/?ref=4A9K2By8b3) | [Storm Trade](https://app.storm.tg/) |
| Swap.coffee | Decentralized token swaps in the TON ecosystem | [Referral link](https://swap.coffee/dex?referral=user_UQAHjLmzhJV4qeV1HmFr7_6W_v_KkO6VyOJq9UnAl8Q4jjhq) | [Swap.coffee](https://swap.coffee/dex) |
| DegenPhone | TON-based Telegram phone-number products | [Invite link](https://t.me/DegenPhoneTonBot/DegenPhones?startapp=ref-C8BF8E7F1B) | [DegenPhone bot](https://t.me/DegenPhoneTonBot/DegenPhones) |
| iMe Ads | Telegram advertising campaign tools | [Invite link](https://t.me/iMe_ads_bot/app?startapp=i_149087654) | [iMe Ads](https://t.me/iMe_ads_bot/app) |
| Major | Telegram games, gifts, NFT-number rentals, and Business Cards | [Invite link](https://t.me/major/start?startapp=149087654---) | [Major](https://t.me/major/start) |
| Tmail | TON-linked Web3 email and messaging | [Referral link](https://ref.tmail.ae/JZtOrw) | [Tmail](https://tmail.ae/) |
| Nym VPN | VPN and privacy-networking guides | [Referral link](https://nym.com/pricing?ref=aYPKAFmGpJi) | [Nym pricing](https://nym.com/pricing) |

Keep the referral URLs exactly as supplied. The direct URLs intentionally omit the referral or invite identifier. In particular, do not rewrite the `danishcrypto` identifier in the Treg referral URL: it is part of the referral path supplied by the owner.

## Disclosure text

Use this disclosure near the first group of referral links, not hidden only in a legal page:

> Some provider links on this page include referral or invite identifiers. If you choose to sign up or make a purchase through one, the project owner may receive a referral benefit. These services are optional, are not required to use the project, and are not endorsements or guarantees. You can choose the direct provider link to visit without the referral identifier. Review each provider's pricing, terms, and privacy practices before using a service.

The website uses this text from `referralDisclosure` in `src/data/affiliateResources.ts`.

## Where each link belongs

- **RackNerd:** VPS provisioning, self-hosting, node, relay, crawler, and deployment documentation.
- **Nano-GPT, PPQ.ai, Cheaper Inference, Atmo Router, and Z.ai:** AI model selection, inference APIs, model routing, coding-agent subscriptions, and agent-development guides.
- **Treg:** Agent integrations, third-party data sources, and API-tooling guides. Explain that each underlying endpoint has its own provider, limits, and terms.
- **Hot Wallet:** TON wallet onboarding and ecosystem guides. Explain custody/security and recovery considerations; never ask users to share seed phrases or private keys.
- **xRocket:** Telegram bot, Mini App, wallet, and payment integration documentation.
- **Hipo Finance:** TON GRAM liquid-staking walkthroughs. Do not promise fixed returns; explain hGRAM, HPO Club, and protocol/token risks.
- **Storm Trade:** TON trading integrations or educational material. Clearly disclose leverage and liquidation risk; never encourage readers to trade beyond their risk tolerance.
- **Swap.coffee:** TON token-swap and DEX documentation. Remind readers to verify token addresses, network, price impact, fees, and slippage.
- **DegenPhone:** Telegram phone-number tools. Do not claim that a number guarantees anonymity or protection from account recovery, identity checks, or jurisdictional requirements.
- **iMe Ads:** Telegram advertising campaign guides. The supplied invite copy advertised a 10% first-deposit bonus; treat this as a user-supplied promotion and tell readers to verify current eligibility and terms in the app.
- **Major:** Telegram games, gifts, NFT-number rentals, and Business Card/channel promotion guides.
- **Tmail:** TON and Web3 email or messaging guides. Do not repeat provider privacy or encryption claims as independently verified guarantees.
- **Nym VPN:** VPN, network privacy, and privacy-tool guides. Do not claim that a VPN makes someone anonymous or guarantees privacy.

## Editorial rules

1. Add a link only when the provider is genuinely relevant to the specific guide, repository, or feature.
2. Keep links contextual and neutral. Describe the service and its use; do not write "use my referral" or make the link sound mandatory.
3. Identify referral or invite links clearly. On websites, offer a clean direct-provider link alongside the referral link wherever practical.
4. Add `rel="sponsored noopener noreferrer"` to HTML anchors that use referral URLs. Use `noopener noreferrer` for direct links.
5. Do not imply a formal partnership, sponsorship, discount, endorsement, security audit, or product benefit unless it has been independently confirmed.
6. Treat promotional bonuses, APYs, quotas, model catalogues, and pricing as changeable. Avoid hard-coding time-sensitive rates or stating that offers are guaranteed.
7. For staking, swaps, and leveraged trading, clearly explain material risks and do not imply guaranteed returns.
8. Do not add these links to unrelated READMEs, protocol specifications, standards submissions, dependency lists, or security-critical instructions.
9. Do not describe a provider as a project dependency. Always keep alternative providers and self-hosting options visible where relevant.
10. When updating a URL or adding a provider, update the registry, this document, and the registry tests together.

## README wording example

For a hosting guide, use a small optional note such as:

> **Optional hosting provider:** [RackNerd](https://my.racknerd.com/aff.php?aff=21380) (referral link; the project owner may receive a benefit). [Visit RackNerd directly](https://racknerd.com/) without the referral identifier.

For AI, payment, TON, trading, communications, or VPN guides, substitute the matching provider and explain the actual use case. Do not paste the whole provider list into every README.
