export interface ComparisonRow {
  dimension: string;
  left: string;
  right: string;
}

export interface ComparisonGuide {
  slug: string;
  title: string;
  leftLabel: string;
  rightLabel: string;
  summary: string;
  tldr: string;
  updatedAt: string;
  rows: ComparisonRow[];
  whenToChooseLeft: string[];
  whenToChooseRight: string[];
  howTheyWorkTogether: string;
  faq: { question: string; answer: string }[];
}

export const comparisons: ComparisonGuide[] = [
  {
    slug: "geo-vs-seo",
    title: "GEO vs Traditional SEO",
    leftLabel: "Generative Engine Optimization (GEO)",
    rightLabel: "Traditional Search Engine Optimization (SEO)",
    summary:
      "A clear, practical comparison of what changes when optimizing for AI answer synthesis versus classic blue-link search rankings.",
    tldr: "Traditional SEO wins ranked URLs on Google search results. GEO wins inline brand citations, source links, and positive vendor recommendations inside synthesized AI answers across ChatGPT Search, Perplexity, Claude, Gemini, and Google AI Overviews. Modern search programs require both because retrieval pipelines build directly on clean technical SEO.",
    updatedAt: "2026-12-01",
    rows: [
      {
        dimension: "Primary unit of visibility",
        left: "Cited passages, brand recommendations, and Share of Model across prompt clusters",
        right: "Ranked URLs in positions 1–10 for discrete keyword queries",
      },
      {
        dimension: "Target platforms",
        left: "ChatGPT Search, Google AI Overviews, Perplexity, Claude, Gemini, Copilot",
        right: "Google Search, Bing, and traditional web indices",
      },
      {
        dimension: "Core content unit",
        left: "Self-contained factual passages, clear definitions, original stats, and comparison tables",
        right: "Keyword-targeted pages optimized around search intent and on-page relevance",
      },
      {
        dimension: "Off-site authority signals",
        left: "Entity consensus across press, review platforms, Reddit, Wikipedia/Wikidata, and analyst lists",
        right: "Referring domain authority, anchor text relevance, and backlink velocity",
      },
      {
        dimension: "Technical prerequisites",
        left: "SSR HTML delivery, AI crawler permissions (OAI-SearchBot, PerplexityBot), llms.txt, connected @graph JSON-LD",
        right: "Crawl budget, XML sitemaps, internal linking, Core Web Vitals, clean canonicals",
      },
      {
        dimension: "Measurement metrics",
        left: "Citation share, mention sentiment, citation leakage rate, and AI-referred pipeline",
        right: "Organic impressions, keyword rank distribution, CTR, and organic conversions",
      },
    ],
    whenToChooseLeft: [
      "Your buyers evaluate complex software, financial services, or technical products by asking conversational prompts.",
      "Your pages already rank well on Google, yet ChatGPT and Perplexity recommend smaller competitors.",
      "You publish original data, pricing frameworks, or technical documentation that models frequently summarize without attribution.",
    ],
    whenToChooseRight: [
      "Your domain still suffers from foundational crawl blocks, duplicate URLs, or slow server rendering.",
      "Your category relies heavily on local map packs, transactional product feeds, or navigational brand searches.",
      "You have not yet established baseline organic indexation across Google and Bing (which also feed ChatGPT and Gemini retrieval).",
    ],
    howTheyWorkTogether:
      "Treat technical SEO as the foundation and GEO as the retrieval and authority layer above it. ChatGPT Search relies on live web indices alongside OAI-SearchBot, and Google AI Overviews draws directly from indexed web passages. A site with broken canonicals or heavy client-side JS fails at both; a site with fast SSR HTML, connected entity schema, and verifiable third-party consensus wins across both blue links and synthesized answers.",
    faq: [
      {
        question: "Is SEO dead because of AI search?",
        answer:
          "No. Organic search still drives substantial commercial demand, and retrieval-augmented AI engines depend on well-indexed web pages. What declined is low-effort informational keyword content written purely to capture clicks without original substance.",
      },
      {
        question: "Can we measure ROI from GEO without guessing?",
        answer:
          "Yes. Combine multi-engine prompt citation tracking with server logs for AI referrals, self-reported attribution ('How did you hear about us?') on demo forms, and branded search lift in high-intent segments.",
      },
    ],
  },
  {
    slug: "aeo-vs-geo",
    title: "AEO vs GEO",
    leftLabel: "Answer Engine Optimization (AEO)",
    rightLabel: "Generative Engine Optimization (GEO)",
    summary:
      "How Answer Engine Optimization and Generative Engine Optimization overlap, where they differ, and how to scope your program.",
    tldr: "Answer Engine Optimization focuses on structuring on-page answers, FAQs, and schema so search engines extract exact direct answers (featured snippets, voice answers, AI Overviews). Generative Engine Optimization expands that discipline to multi-turn LLM synthesis, third-party entity consensus, crawler governance, and Share of Model across ChatGPT, Claude, Perplexity, and Gemini.",
    updatedAt: "2026-12-01",
    rows: [
      {
        dimension: "Scope",
        left: "Direct-answer extraction from owned pages into answer boxes and summaries",
        right: "Full ecosystem visibility across owned pages, off-site entity consensus, and multi-engine retrieval",
      },
      {
        dimension: "Primary lever",
        left: "Question-led headings, concise 40–65 word answer blocks, FAQ and HowTo markup",
        right: "Passage architecture plus digital PR, review consensus, original studies, and crawler telemetry",
      },
      {
        dimension: "Typical query style",
        left: "Single factual or definitional questions ('What is entity disambiguation?')",
        right: "Multi-constraint commercial prompts ('Best SOC 2 platform for hybrid Kubernetes teams under $30k')",
      },
      {
        dimension: "Competitive moat",
        left: "Clarity and speed of structural formatting on your domain",
        right: "Combined technical clarity, unique data, and independent third-party corroboration",
      },
    ],
    whenToChooseLeft: [
      "You already have a large library of high-ranking guides that lose featured answers or AI Overview slots due to buried conclusions.",
      "You operate a documentation portal, medical reference hub, or support center serving factual queries.",
    ],
    whenToChooseRight: [
      "You want AI engines to shortlist and recommend your brand in open-ended commercial comparisons.",
      "Competitors hold stronger third-party press, review, or community mentions that dominate LLM synthesis.",
    ],
    howTheyWorkTogether:
      "In practice, AEO is a core pillar inside every comprehensive GEO program. You use AEO discipline to make every owned page straightforward to parse and quote, while GEO extends outward into knowledge graphs, third-party citations, and multi-engine measurement.",
    faq: [
      {
        question: "Do we need two separate agencies for AEO and GEO?",
        answer:
          "No. Splitting on-page answer structure from off-site entity authority creates misaligned copy and fragmented reporting. One integrated team should own technical infrastructure, editorial architecture, and citation telemetry together.",
      },
    ],
  },
  {
    slug: "in-house-geo-vs-agency",
    title: "In-House GEO vs Specialist Agency",
    leftLabel: "Specialist AI Search Agency",
    rightLabel: "In-House GEO Team",
    summary:
      "An honest breakdown of cost, speed, tooling, and when building internally makes more sense than hiring an agency.",
    tldr: "An in-house SEO/GEO lead makes sense once search is a core permanent channel with dedicated engineering and PR support. A specialist agency makes sense when you need cross-industry citation data, immediate technical schema and crawler architecture, and senior editorial capacity without spending six months hiring.",
    updatedAt: "2026-12-01",
    rows: [
      {
        dimension: "Time to launch",
        left: "2 to 3 weeks from kickoff to baseline prompt telemetry and technical roadmap",
        right: "3 to 6 months for recruiting, onboarding, and building multi-engine tracking workflows",
      },
      {
        dimension: "Annual fixed cost",
        left: "Predictable audit ($3,500) or monthly retainer ($6,500–$16,000/mo) with flexible scope",
        right: "$160k–$280k+ fully loaded for a senior search engineer, editor, and digital PR support",
      },
      {
        dimension: "Pattern recognition",
        left: "Observes crawler changes and AI citation shifts across dozens of live B2B domains weekly",
        right: "Deep product intimacy inside one company, narrower visibility into broader engine shifts",
      },
      {
        dimension: "Internal handoff",
        left: "Requires 1–2 hours/week from an internal product owner and engineering review for PRs",
        right: "Embedded directly in product sprints and internal Slack channels",
      },
    ],
    whenToChooseLeft: [
      "You want an authoritative baseline audit and 90-day sprint plan within three weeks.",
      "Your current marketing team already has strong product marketers who lack specialized schema, crawler, and GEO telemetry depth.",
    ],
    whenToChooseRight: [
      "Organic and AI search already drive more than half of your enterprise pipeline and require daily product-led SEO engineering.",
      "You have budget to hire both technical search engineering and dedicated editorial research staff.",
    ],
    howTheyWorkTogether:
      "Our highest-performing clients pair an internal Growth or Content Lead (who owns brand voice and internal SME access) with our specialist team for technical architecture, multi-engine telemetry, primary research, and off-site authority.",
    faq: [
      {
        question: "Do you help train our internal team so we can eventually bring GEO in-house?",
        answer:
          "Yes. We document every prompt panel, schema template, and editorial rubric in your own repository so nothing is trapped in a black box.",
      },
    ],
  },
];

export function getComparisonBySlug(slug: string): ComparisonGuide | undefined {
  return comparisons.find((item) => item.slug === slug);
}
