import type { Metadata } from "next";
import Link from "next/link";
import { BeBrokerCTA } from "@/components/BeBrokerCTA";
import { JsonLd } from "@/components/JsonLd";
import { WhiteLabelFlowVisual } from "@/components/Visuals";
import { cloneScriptPages, siteConfig, whiteLabelPages } from "@/data/site";

const intentClusters = [
  {
    title: "Digital options platform searches",
    description:
      "Commercial searches around Binomo, Quotex, Pocket Option and similar apps usually need trading room, demo/real accounts, payments, CRM and strict risk language.",
    slugs: ["binomo-clone-script", "quotex-clone-script", "pocket-option-clone-script", "iq-option-clone-script"]
  },
  {
    title: "Crypto exchange and trading app scope",
    description:
      "Crypto and trading app queries need wallet, ledger, security, liquidity, referrals, support workflows and a clear original-brand launch plan.",
    slugs: ["binance-clone-script", "okx-clone-script", "bybit-clone-script", "crypto-exchange-clone-script"]
  },
  {
    title: "Broker and charting infrastructure",
    description:
      "Broker-style searches should connect CRM, KYC, IB or affiliate tracking, reporting, support, risk controls and platform governance.",
    slugs: ["exness-clone-script", "metatrader-5-clone-script", "tradingview-clone-script", "trading-app-clone-script"]
  }
];

const whiteLabelDecisionPages = whiteLabelPages.filter((page) =>
  ["broker-white-label-solution", "binary-options-platform-software", "forex-broker-crm-software"].includes(page.slug)
);

export const metadata: Metadata = {
  title: "Clone script guides for trading, broker and crypto platforms",
  description:
    "Compare clone script requests for trading apps, brokers and crypto platforms, with brand-safe white label guidance, launch modules, compliance notes and platform scope planning.",
  alternates: {
    canonical: "/clone-script"
  },
  openGraph: {
    title: "Clone script guides for trading, broker and crypto platforms",
    description:
      "Brand-safe clone script guides for trading app, broker and crypto platform launch planning.",
    url: `${siteConfig.domain}/clone-script`
  }
};

export default function CloneScriptIndexPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Trading platform clone scripts and white label alternatives",
          description: metadata.description,
          url: `${siteConfig.domain}/clone-script`,
          inLanguage: "en-US",
          isPartOf: {
            "@type": "WebSite",
            "@id": `${siteConfig.domain}#website`,
            name: siteConfig.name,
            url: siteConfig.domain
          },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: cloneScriptPages.map((page, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: page.title,
              url: `${siteConfig.domain}/clone-script/${page.slug}`
            }))
          }
        }}
      />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_0.45fr]">
          <div className="rounded-[1.5rem] bg-ink p-7 text-white shadow-soft md:p-10">
            <p className="inline-flex rounded-xl border border-white/15 bg-white/10 px-3 py-1 text-xs font-black uppercase tracking-[0.01em] text-accent">
              Platform build guides
            </p>
            <h1 className="mt-4 max-w-3xl text-balance text-4xl font-black tracking-tight text-white md:text-5xl">
              Clone script guides for trading, broker and crypto platforms
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
              Translate searches like Binomo clone script, Quotex clone script and Binance
              clone script into original white label or custom platform scopes: trading room,
              CRM, payments, KYC/AML, affiliate tracking, reporting and compliance review.
            </p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ["Digital options style", "Short-cycle trading flows, demo/real account journeys, payments, CRM and affiliate tracking."],
                ["Broker infrastructure", "Cabinet, KYC, IB or affiliate module, reporting, support workflows and risk controls."],
                ["Crypto platform scope", "Wallet, ledger, liquidity, security, monitoring, referral rules and compliance operations."]
              ].map(([title, copy]) => (
                <div key={title} className="rounded-xl border border-white/15 bg-white/10 p-5">
                  <p className="text-sm font-black text-white">{title}</p>
                  <p className="mt-2 text-sm leading-7 text-white/70">{copy}</p>
                </div>
              ))}
            </div>
          </div>
          <BeBrokerCTA compact />
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="md:col-span-2 grid gap-5 lg:grid-cols-3">
            {intentClusters.map((cluster) => (
              <section key={cluster.title} className="surface-card rounded-[1.5rem] p-6">
                <h2 className="text-balance text-2xl font-black tracking-tight text-ink">
                  {cluster.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-muted">{cluster.description}</p>
                <div className="mt-5 grid gap-2">
                  {cluster.slugs.map((slug) => {
                    const page = cloneScriptPages.find((item) => item.slug === slug);
                    if (!page) return null;

                    return (
                      <Link
                        key={page.slug}
                        href={`/clone-script/${page.slug}`}
                        className="rounded-xl bg-cream/80 px-4 py-3 text-sm font-black text-ink transition hover:bg-brand hover:text-white"
                      >
                        {page.keyword}
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <section className="md:col-span-2 rounded-[1.5rem] bg-ink p-7 text-white shadow-soft">
            <p className="text-xs font-black uppercase tracking-[0.02em] text-accent">
              White label next step
            </p>
            <h2 className="mt-3 text-balance text-3xl font-black tracking-tight">
              After the clone-script search, compare the operating model
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-white/70">
              These pages explain the infrastructure behind launch cost, CRM, payments, affiliate
              reporting and compliance so the clone-script topic connects to a practical B2B decision.
            </p>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {whiteLabelDecisionPages.map((page) => (
                <Link
                  key={page.slug}
                  href={`/white-label/${page.slug}`}
                  className="rounded-2xl bg-white/10 p-4 text-sm font-black text-white transition hover:bg-white hover:text-ink"
                >
                  {page.title}
                </Link>
              ))}
            </div>
          </section>

          {cloneScriptPages.map((page) => (
            <Link
              key={page.slug}
              href={`/clone-script/${page.slug}`}
              className="visual-card group rounded-[1.25rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <p className="text-xs font-black uppercase tracking-[0.02em] text-brand">
                {page.keyword}
              </p>
              <h2 className="mt-3 text-balance text-2xl font-black tracking-tight text-ink group-hover:text-brand">
                {page.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted">{page.description}</p>
              <p className="mt-5 text-sm font-black text-accent">Read the build brief</p>
            </Link>
          ))}
        </div>

        <div className="mt-14">
          <WhiteLabelFlowVisual />
        </div>
      </section>
    </>
  );
}
