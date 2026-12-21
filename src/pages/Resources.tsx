import { useMemo, useState } from 'react';
import { useSeoMeta } from '@unhead/react';
import {
  ArrowUpRight,
  BrainCircuit,
  Bot,
  Check,
  Coins,
  ExternalLink,
  Mail,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import {
  affiliateResources,
  referralDisclosure,
  type AffiliateResourceCategory,
} from '@/data/affiliateResources';
import type { LucideIcon } from 'lucide-react';

type ResourceSection = {
  id: AffiliateResourceCategory;
  title: string;
  shortTitle: string;
  description: string;
  Icon: LucideIcon;
};

const resourceSections: ResourceSection[] = [
  {
    id: 'infrastructure',
    title: 'Hosting & infrastructure',
    shortTitle: 'Infrastructure',
    description: 'Compute for self-hosted services and project backends.',
    Icon: Server,
  },
  {
    id: 'ai-models',
    title: 'AI models, inference & coding plans',
    shortTitle: 'AI & models',
    description: 'Model APIs, routing gateways, inference, and coding-agent subscriptions.',
    Icon: BrainCircuit,
  },
  {
    id: 'agent-tools',
    title: 'Agent tools & data',
    shortTitle: 'Agent tools',
    description: 'External APIs and data tools for coding and research agents.',
    Icon: Bot,
  },
  {
    id: 'payments',
    title: 'Wallets & payments',
    shortTitle: 'Payments',
    description: 'Telegram-native wallet and payment tooling.',
    Icon: Wallet,
  },
  {
    id: 'ton-defi',
    title: 'TON DeFi & swaps',
    shortTitle: 'TON DeFi',
    description: 'Staking and decentralized token-swap interfaces. Review protocol and transaction risks.',
    Icon: Coins,
  },
  {
    id: 'trading',
    title: 'Trading platforms',
    shortTitle: 'Trading',
    description: 'Markets and trading applications. Leveraged products can result in rapid losses.',
    Icon: TrendingUp,
  },
  {
    id: 'telegram-apps',
    title: 'Telegram apps & services',
    shortTitle: 'Telegram',
    description: 'Mini Apps and bots for phone-number products, advertising, games, and community services.',
    Icon: Smartphone,
  },
  {
    id: 'communications',
    title: 'Email & communications',
    shortTitle: 'Communications',
    description: 'Web3-linked email and messaging services.',
    Icon: Mail,
  },
  {
    id: 'privacy-networking',
    title: 'Privacy & networking',
    shortTitle: 'Privacy',
    description: 'Additional network privacy tools to evaluate for your own setup.',
    Icon: ShieldCheck,
  },
];

function matchesQuery(resource: (typeof affiliateResources)[number], query: string) {
  if (!query) return true;
  const haystack = [
    resource.name,
    resource.category,
    resource.summary,
    resource.actionLabel,
    resource.directUrl,
  ].join(' ').toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export default function Resources() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<AffiliateResourceCategory | 'all'>('all');
  const [showDisclosure, setShowDisclosure] = useState(false);

  useSeoMeta({
    title: 'Services Directory - 0xPrivacy.online',
    description:
      'Explore optional infrastructure, AI, agent, TON, Telegram, trading, communications and privacy services with transparent referral and direct links.',
  });

  const filteredResources = useMemo(
    () => affiliateResources.filter((resource) =>
      matchesQuery(resource, query)
      && (activeCategory === 'all' || resource.category === activeCategory),
    ),
    [query, activeCategory],
  );

  const visibleSections = resourceSections.filter((section) =>
    filteredResources.some((resource) => resource.category === section.id),
  );

  const clearFilters = () => {
    setQuery('');
    setActiveCategory('all');
  };

  return (
    <SiteLayout>
      <section className="relative overflow-hidden border-b border-[#00ff9f]/10">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,255,159,0.10),transparent_65%)]" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-10 sm:pb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-[#00ff9f]/60" />
            <p className="font-mono text-[11px] text-[#00ff9f]/70 uppercase tracking-[0.22em]">
              0xPrivacy field directory
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05]">
                Tools for the
                <span className="block text-[#00ff9f]">independent stack.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-sm sm:text-base text-white/65 leading-relaxed">
                A curated directory of services that can help you build, host,
                connect and protect your own digital infrastructure. Compare
                providers, inspect the direct links, and choose what fits your setup.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:min-w-[220px]">
              <div className="rounded-xl border border-[#00ff9f]/15 bg-[#00ff9f]/[0.04] p-4">
                <p className="font-mono text-2xl text-[#00ff9f] tabular-nums">{affiliateResources.length}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-white/45">Listed services</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                <p className="font-mono text-2xl text-white tabular-nums">{resourceSections.length}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-white/45">Categories</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="rounded-2xl border border-white/10 bg-[#080d0b] p-4 sm:p-5 shadow-[0_12px_60px_rgba(0,0,0,0.25)]">
          <label htmlFor="service-search" className="block text-xs font-mono uppercase tracking-widest text-white/55 mb-3">
            Find a service
          </label>
          <div className="relative">
            <Search aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00ff9f]/65" />
            <input
              id="service-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search hosting, AI, wallets, privacy…"
              className="w-full min-h-12 rounded-xl border border-white/15 bg-black/60 pl-11 pr-11 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-[#00ff9f]/60 focus:ring-2 focus:ring-[#00ff9f]/15"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-lg text-white/55 hover:text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00ff9f]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1 -mx-1 px-1" aria-label="Filter by category">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              aria-pressed={activeCategory === 'all'}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-mono border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ff9f] ${activeCategory === 'all' ? 'bg-[#00ff9f] text-black border-[#00ff9f]' : 'bg-white/[0.03] text-white/60 border-white/10 hover:border-[#00ff9f]/40 hover:text-white'}`}
            >
              All services
            </button>
            {resourceSections.map(({ id, shortTitle, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveCategory(id)}
                aria-pressed={activeCategory === id}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-mono border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ff9f] ${activeCategory === id ? 'bg-[#00ff9f]/15 text-[#00ff9f] border-[#00ff9f]/50' : 'bg-white/[0.03] text-white/55 border-white/10 hover:border-[#00ff9f]/35 hover:text-white'}`}
              >
                <Icon aria-hidden="true" className="w-3.5 h-3.5" />
                {shortTitle}
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-3 text-xs text-white/45">
            <p aria-live="polite">
              Showing <span className="text-white font-semibold tabular-nums">{filteredResources.length}</span> of {affiliateResources.length} services
            </p>
            {(query || activeCategory !== 'all') && (
              <button type="button" onClick={clearFilters} className="text-[#00ff9f]/80 hover:text-[#00ff9f] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#00ff9f]">
                Reset filters
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#00ff9f]/20 bg-[#00ff9f]/[0.035] p-4 sm:p-5">
          <ShieldCheck aria-hidden="true" className="w-5 h-5 shrink-0 text-[#00ff9f] mt-0.5" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white">Independent choices. Transparent links.</p>
            <p className="mt-1 text-xs sm:text-sm text-white/60 leading-relaxed">
              These providers are independent services, not requirements for using 0xPrivacy.
              Some links may provide a referral benefit to the project. Every listing offers
              a direct route without referral parameters where practical.
            </p>
            <button
              type="button"
              onClick={() => setShowDisclosure((value) => !value)}
              aria-expanded={showDisclosure}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono text-[#00ff9f] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ff9f]"
            >
              {showDisclosure ? 'Hide full disclosure' : 'Read full disclosure'}
              <ArrowUpRight aria-hidden="true" className="w-3 h-3" />
            </button>
            {showDisclosure && (
              <p className="mt-3 border-t border-[#00ff9f]/15 pt-3 text-xs text-white/60 leading-relaxed">
                {referralDisclosure}
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 space-y-12">
          {visibleSections.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 py-16 px-6 text-center">
              <Search aria-hidden="true" className="w-8 h-8 mx-auto text-white/25" />
              <h2 className="mt-4 text-lg font-semibold text-white">No services found</h2>
              <p className="mt-2 text-sm text-white/45">Try another search term or clear the selected category.</p>
              <button type="button" onClick={clearFilters} className="mt-5 rounded-lg bg-[#00ff9f] px-4 py-2.5 text-sm font-semibold text-black hover:bg-[#00ff9f]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Show all services
              </button>
            </div>
          ) : visibleSections.map(({ id, title, description, Icon }, index) => {
            const sectionResources = filteredResources.filter((resource) => resource.category === id);
            return (
              <section key={id} id={`category-${id}`} aria-labelledby={`resource-section-${id}`} className="scroll-mt-24">
                <div className="flex items-start gap-3 mb-5">
                  <div className="w-11 h-11 shrink-0 rounded-xl border border-[#00ff9f]/25 bg-[#00ff9f]/[0.06] flex items-center justify-center">
                    <Icon aria-hidden="true" className="w-5 h-5 text-[#00ff9f]" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00ff9f]/65 mb-1">
                      {String(index + 1).padStart(2, '0')} / directory
                    </p>
                    <h2 id={`resource-section-${id}`} className="text-lg sm:text-xl font-bold text-white">
                      {title}
                      <span className="ml-2 align-middle text-xs font-mono font-normal text-white/35">{sectionResources.length}</span>
                    </h2>
                    <p className="text-xs sm:text-sm text-white/50 mt-1">{description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {sectionResources.map((resource) => (
                    <article
                      key={resource.id}
                      aria-label={`${resource.name} service card`}
                      className="group flex flex-col rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.045] to-white/[0.012] p-5 sm:p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#00ff9f]/35 hover:shadow-[0_12px_35px_rgba(0,255,159,0.06)]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-base sm:text-lg font-semibold text-white group-hover:text-[#baffdf] transition-colors">
                            {resource.name}
                          </h3>
                          <p className="mt-1 text-[10px] font-mono uppercase tracking-wider text-white/35">Independent provider</p>
                        </div>
                        <span className="shrink-0 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] text-white/45">
                          <Check aria-hidden="true" className="w-3 h-3 text-[#00ff9f]/70" />
                          Optional
                        </span>
                      </div>
                      <p className="mt-4 flex-1 text-sm text-white/65 leading-relaxed">
                        {resource.summary}
                      </p>
                      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <a
                          href={resource.referralUrl}
                          target="_blank"
                          rel="sponsored noopener noreferrer"
                          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#00ff9f] px-4 py-3 text-xs font-semibold text-black transition hover:bg-[#baffdf] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          {resource.actionLabel}
                          <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={resource.directUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.025] px-4 py-3 text-xs font-medium text-white/75 transition hover:border-white/35 hover:bg-white/[0.06] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00ff9f]"
                        >
                          Visit directly
                          <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                        </a>
                      </div>
                      <p className="mt-3 text-[10px] text-white/35 text-center">
                        The first link may support 0xPrivacy through a referral.
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-amber-300/15 bg-amber-200/[0.035] p-5 sm:p-6">
          <div className="flex gap-3">
            <ShieldCheck aria-hidden="true" className="w-5 h-5 shrink-0 text-amber-200/75 mt-0.5" />
            <div>
              <h2 className="text-sm font-semibold text-white">Use your own judgement</h2>
              <p className="mt-2 text-xs sm:text-sm text-white/55 leading-relaxed">
                A listing is not a security review or a guarantee of reliability. Staking,
                token swaps and leveraged trading carry financial risk, including loss of
                funds. A VPN or phone-number product does not, by itself, guarantee anonymity.
                Check current pricing, service terms, network, jurisdiction and privacy
                documentation before choosing a provider. Keep control of your own accounts,
                keys and backups.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
