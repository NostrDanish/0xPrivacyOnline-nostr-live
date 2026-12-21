import { useSeoMeta } from '@unhead/react';
import {
  ArrowUpRight,
  BrainCircuit,
  Bot,
  Coins,
  Mail,
  Server,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { SiteLayout } from '@/components/layout/SiteLayout';
import {
  affiliateResources,
  referralDisclosure,
  type AffiliateResourceCategory,
} from '@/data/affiliateResources';
import type { LucideIcon } from 'lucide-react';

const resourceSections: {
  id: AffiliateResourceCategory;
  title: string;
  description: string;
  Icon: LucideIcon;
}[] = [
  {
    id: 'infrastructure',
    title: 'Hosting & infrastructure',
    description: 'Compute for self-hosted services and project backends.',
    Icon: Server,
  },
  {
    id: 'ai-models',
    title: 'AI models, inference & coding plans',
    description: 'Model APIs, routing gateways, inference, and coding-agent subscriptions.',
    Icon: BrainCircuit,
  },
  {
    id: 'agent-tools',
    title: 'Agent tools & data',
    description: 'External APIs and data tools that can be used by coding and research agents.',
    Icon: Bot,
  },
  {
    id: 'payments',
    title: 'Wallets & payments',
    description: 'Telegram-native wallet and payment tooling.',
    Icon: Wallet,
  },
  {
    id: 'ton-defi',
    title: 'TON DeFi & swaps',
    description: 'Staking and decentralized token-swap interfaces. Review protocol and transaction risks.',
    Icon: Coins,
  },
  {
    id: 'trading',
    title: 'Trading platforms',
    description: 'Markets and trading applications. Leveraged products can result in rapid losses.',
    Icon: TrendingUp,
  },
  {
    id: 'telegram-apps',
    title: 'Telegram apps & services',
    description: 'Mini Apps and bots for phone-number products, advertising, games, and community services.',
    Icon: Smartphone,
  },
  {
    id: 'communications',
    title: 'Email & communications',
    description: 'Web3-linked email and messaging services.',
    Icon: Mail,
  },
  {
    id: 'privacy-networking',
    title: 'Privacy & networking',
    description: 'Additional network privacy tools to evaluate for your own setup.',
    Icon: ShieldCheck,
  },
];

export default function Resources() {
  useSeoMeta({
    title: 'Infrastructure & Services - 0xPrivacy.online',
    description:
      'Optional infrastructure, AI, agent, TON, Telegram, trading, communications, and privacy networking services relevant to the 0xPrivacy ecosystem.',
  });

  return (
    <SiteLayout>
      <section className="pt-12 pb-8 border-b border-[#00ff9f]/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs text-[#00ff9f]/40 uppercase tracking-widest mb-2">
            // optional services
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-3">
            Infrastructure <span className="text-[#00ff9f]">& Services</span>
          </h1>
          <p className="text-sm text-white/45 max-w-2xl leading-relaxed">
            A practical directory of services related to running infrastructure,
            building AI and agent workflows, using TON and Telegram apps, trading,
            communications, and network privacy. These providers are independent
            of 0xPrivacy and none is required to use the site or its open-source projects.
          </p>
        </div>
      </section>

      <section className="py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[#00ff9f]/10 bg-[#00ff9f]/[0.025] p-4 sm:p-5 mb-10">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#00ff9f]/60 mb-2">
              // transparent links
            </p>
            <p className="text-xs sm:text-sm text-white/50 leading-relaxed">
              {referralDisclosure}
            </p>
          </div>

          <div className="space-y-12">
            {resourceSections.map(({ id, title, description, Icon }, index) => {
              const sectionResources = affiliateResources.filter(
                (resource) => resource.category === id,
              );

              if (sectionResources.length === 0) return null;

              return (
                <section key={id} aria-labelledby={`resource-section-${id}`}>
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 shrink-0 rounded-lg border border-[#00ff9f]/20 bg-[#00ff9f]/[0.04] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#00ff9f]/70" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-[#00ff9f]/35 mb-1">
                        {String(index + 1).padStart(2, '0')} // directory
                      </p>
                      <h2
                        id={`resource-section-${id}`}
                        className="text-lg font-bold text-white"
                      >
                        {title}
                      </h2>
                      <p className="text-xs text-white/35 mt-1">{description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {sectionResources.map((resource) => (
                      <article
                        key={resource.id}
                        className="border border-[#00ff9f]/10 rounded-lg bg-white/[0.015] p-5 hover:border-[#00ff9f]/20 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-semibold text-white text-base">
                            {resource.name}
                          </h3>
                          <span className="font-mono text-[9px] uppercase tracking-wider text-white/25 border border-white/10 rounded px-2 py-1 shrink-0">
                            external service
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-white/45 leading-relaxed min-h-10">
                          {resource.summary}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-5">
                          <a
                            href={resource.referralUrl}
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#00ff9f]/80 hover:text-[#00ff9f] transition-colors"
                          >
                            {resource.actionLabel}
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                          <a
                            href={resource.directUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-white/35 hover:text-white/65 transition-colors"
                          >
                            Visit directly (no referral)
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-12 pt-6 border-t border-[#00ff9f]/5">
            <p className="text-[11px] text-white/25 leading-relaxed max-w-3xl">
              A listing is not a security review or a guarantee of reliability.
              Staking, token swaps, and leveraged trading carry financial risk,
              including loss of funds. Check current pricing, service terms,
              network, jurisdiction, and privacy documentation before choosing
              any provider. Always keep control of your own accounts, keys, and backups.
            </p>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
