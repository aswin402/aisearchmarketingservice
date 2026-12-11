export interface PricingTier {
  id: string;
  name: string;
  price: string;
  cadence: string;
  summary: string;
  bestFor: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
  deliverables: string[];
}

export const pricingData = {
  monumentOffer: {
    lineOne: "GEO retainers from",
    priceBlock: "$6,500",
    lineTwo: "/ month.",
    supportingSentence:
      "Quarter-to-quarter with no lock-in. Includes multi-engine citation telemetry across 250 commercial prompts, technical schema and crawler engineering, answer-first editorial production, and bi-weekly reporting.",
    ctaLabel: "Book a Scope Call",
    ctaHref: "/contact?tier=growth-geo",
    secondaryLinkLabel: "Need a standalone 3-week AI Visibility Audit ($3,500) first?",
    secondaryLinkHref: "/audit",
  },
  tiers: [
    {
      id: "ai-visibility-audit",
      name: "AI Visibility Audit",
      price: "$3,500",
      cadence: "One-time · 3-week delivery",
      summary:
        "Complete multi-engine diagnostic, technical crawler inspection, and an engineering-ready 90-day roadmap.",
      bestFor: "Teams validating AI search opportunity before committing to an ongoing program.",
      ctaLabel: "Request Audit",
      ctaHref: "/audit",
      deliverables: [
        "250 commercial buyer prompts tested across ChatGPT, Perplexity, AI Overviews, Claude, and Gemini",
        "Competitor Share of Model & third-party citation-source breakdown",
        "Server-side HTML, robots.txt, llms.txt, and JSON-LD entity graph audit",
        "Page-by-page rewrite briefs for your top 20 commercial URLs",
        "60-minute executive and engineering handoff workshop",
      ],
    },
    {
      id: "growth-geo",
      name: "Growth GEO Retainer",
      price: "$6,500",
      cadence: "Per month · Quarter-to-quarter",
      summary:
        "Ongoing technical AI SEO, answer-first editorial architecture, and continuous multi-engine telemetry.",
      bestFor: "B2B SaaS, fintech, and direct brands scaling commercial citations and organic pipeline.",
      highlighted: true,
      ctaLabel: "Start Growth Program",
      ctaHref: "/contact?tier=growth-geo",
      deliverables: [
        "Continuous Share of Model & citation leakage monitoring across five AI engines",
        "4 to 6 human-researched GEO guides, comparison hubs, or legacy page restructures monthly",
        "Connected JSON-LD schema deployment and automated llms.txt governance",
        "Entity consolidation across core directories and review platforms",
        "Bi-weekly pipeline attribution and executive scorecard",
      ],
    },
    {
      id: "enterprise-citation",
      name: "Enterprise Citation Program",
      price: "$14,000",
      cadence: "Per month · Custom scope",
      summary:
        "Full-scale retrieval engineering, quarterly primary data studies, digital PR authority, and multi-market coverage.",
      bestFor: "Multi-product enterprises, regulated industries, and international brands competing on global prompts.",
      ctaLabel: "Discuss Enterprise Scope",
      ctaHref: "/contact?tier=enterprise-citation",
      deliverables: [
        "1,000+ multi-region, persona-segmented prompts tracked weekly across all major answer engines",
        "Quarterly original benchmark research studies engineered for editorial press and LLM citation",
        "Dedicated technical search engineer embedded with your web and docs repositories",
        "Digital PR and third-party consensus campaigns targeting category-defining publications",
        "Custom Looker Studio / warehouse telemetry exports and quarterly board reporting",
      ],
    },
  ] satisfies PricingTier[],
  comparisonMatrix: [
    { feature: "Multi-engine prompt tracking", audit: "250 prompts (snapshot)", growth: "250 prompts (ongoing)", enterprise: "1,000+ prompts (weekly)" },
    { feature: "Technical schema & llms.txt", audit: "Full spec + templates", growth: "Implemented & maintained", enterprise: "Embedded engineering PRs" },
    { feature: "Answer-first content production", audit: "20 page rewrite briefs", growth: "4–6 assets / month", enterprise: "10–14 assets + primary studies" },
    { feature: "Digital PR & entity authority", audit: "Source gap audit", growth: "Directory & profile sync", enterprise: "Full editorial PR campaigns" },
    { feature: "Attribution & pipeline reporting", audit: "Baseline executive deck", growth: "Bi-weekly scorecard", enterprise: "Custom BI + board deck" },
  ],
};
