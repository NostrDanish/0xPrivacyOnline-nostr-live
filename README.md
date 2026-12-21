# 0xPrivacy.online

0xPrivacy.online is an open-source Nostr client and privacy-focused community hub. The site brings together Nostr identity and social features, community resources, privacy tools, guides, and a mirror vault.

## Project

- **Live site:** https://0xprivacy.online
- **Privacy tools:** `/tools`
- **Infrastructure & Services:** `/resources`
- **Source code:** https://github.com/NostrDanish/0xPrivacyOnline-nostr-live

## Optional services directory

The `/resources` page lists 17 optional third-party services relevant to infrastructure, AI model access, TON wallets and payments, Telegram services, trading, communications, and privacy networking.

The registry is maintained in [`src/data/affiliateResources.ts`](src/data/affiliateResources.ts). The page provides both a referral URL and a clean provider URL, with a disclosure shown before the links.

See [`docs/REFERRAL-RESOURCES.md`](docs/REFERRAL-RESOURCES.md) for the approved URLs, usage guidance, and wording for other project documentation. Add these links only where the service is relevant; they are not required dependencies or endorsements.

## Development

Requirements: Node.js 22 or later and npm.

```bash
npm install
npm run dev
```

Build the site:

```bash
npm run build
```

Run the repository checks:

```bash
npm test
```

## Contributions

Contributions should preserve the project's privacy-first approach, avoid unnecessary tracking, and keep external services optional. Review the project guidance in [`AGENTS.md`](AGENTS.md) before making changes.
