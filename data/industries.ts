export interface IndustryPlaybook {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  buyerBehavior: string;
  primaryRisks: string[];
  geoPlaybook: { title: string; detail: string }[];
  prioritySchemas: string[];
  samplePrompts: string[];
  image: string;
  imageAlt: string;
  relatedCaseStudySlug: string;
}

export const industries: IndustryPlaybook[] = [
  {
    slug: "b2b-saas",
    name: "B2B SaaS & Infrastructure",
    headline: "Win vendor shortlists inside ChatGPT and Perplexity",
    summary:
      "Technical buyers now validate architectures, pricing models, and alternatives in conversational AI before filling out a single demo form.",
    buyerBehavior:
      "Engineering leaders, RevOps buyers, and security reviewers ask multi-constraint prompts combining stack compatibility, compliance posture, and competitor trade-offs.",
    primaryRisks: [
      "Product documentation locked behind client-side JavaScript or authentication walls that crawlers skip",
      "Pricing and integration matrices omitted from public pages, forcing models to guess from outdated forum threads",
      "Competitors dominating third-party roundup and G2 comparison consensus",
    ],
    geoPlaybook: [
      {
        title: "Public technical architecture & integration hubs",
        detail:
          "Publish server-rendered capability matrices detailing exact protocols, SOC 2 controls, and native integrations so LLMs answer multi-constraint queries accurately.",
      },
      {
        title: "Objective comparison pages",
        detail:
          "Replace defensive marketing battlecards with fair, tabular trade-off comparisons explaining where your product excels and where another tool fits better.",
      },
      {
        title: "Documentation llms.txt & schema linking",
        detail:
          "Expose clean Markdown or SSR documentation routes linked via llms.txt and connected SoftwareApplication JSON-LD.",
      },
    ],
    prioritySchemas: ["SoftwareApplication", "Organization", "FAQPage", "TechArticle", "BreadcrumbList"],
    samplePrompts: [
      "Which cloud observability platforms support OpenTelemetry natively with predictable ingest pricing?",
      "Compare SOC 2 automation tools for a 150-person multi-cloud engineering team.",
      "What are the best alternatives to legacy enterprise data warehouses for real-time analytics?",
    ],
    image: "/images/ai-case-enterprise.jpg",
    imageAlt: "Serene AI search research studio with brushed forest-black compute towers and frosted jade glass panels",
    relatedCaseStudySlug: "enterprise-b2b-saas-citation-architecture",
  },
  {
    slug: "fintech",
    name: "Fintech & Payments",
    headline: "Build verifiable entity trust in regulated markets",
    summary:
      "AI engines apply heightened skepticism to financial queries. Clear licensing disclosures, authoritative citations, and consistent entity facts determine who gets recommended.",
    buyerBehavior:
      "CFOs, controllers, and treasury leads ask AI engines about fee structures, cross-border settlement rails, regulatory status, and ERP integrations.",
    primaryRisks: [
      "Ambiguous entity names or fragmented press releases causing LLMs to confuse licensing jurisdictions",
      "Missing author credentials and compliance review dates lowering trust signals on YMYL queries",
      "Outdated third-party fee breakdowns persisting in AI answers months after pricing updates",
    ],
    geoPlaybook: [
      {
        title: "Verified credentialed authorship",
        detail:
          "Pair every financial guide with named authors, verifiable Person schema, editorial review timestamps, and transparent methodology notes.",
      },
      {
        title: "Canonical fee & compliance reference pages",
        detail:
          "Maintain clear, structured documentation for supported jurisdictions, settlement timelines, and fee schedules so models stop hallucinating terms.",
      },
      {
        title: "Primary financial benchmark studies",
        detail:
          "Publish anonymized treasury or payment latency data that financial journalists and AI search systems both cite.",
      },
    ],
    prioritySchemas: ["FinancialService", "Organization", "Article", "Person", "FAQPage"],
    samplePrompts: [
      "Which multi-currency treasury platforms support automated NetSuite reconciliation in the EU and UK?",
      "Compare B2B ACH and wire settlement fees across modern corporate card providers.",
      "How do regulated payment processors handle PCI DSS 4.0 compliance for embedded checkouts?",
    ],
    image: "/images/ai-pillar-entity.jpg",
    imageAlt: "Obsidian compute monoliths interconnected by mineral-jade fiber-optic glass channels on bone stone plinth",
    relatedCaseStudySlug: "regulated-fintech-entity-authority",
  },
  {
    slug: "ecommerce",
    name: "Ecommerce & Direct Brands",
    headline: "Own high-intent product recommendations in AI shopping",
    summary:
      "Product discovery is shifting from filter sidebars to conversational shopping queries asking for exact materials, dimensions, care standards, and comparisons.",
    buyerBehavior:
      "Shoppers describe exact room sizes, budgets, material durability, and warranty requirements in a single prompt, and expect three vetted product recommendations.",
    primaryRisks: [
      "Thin manufacturer product descriptions lacking real specification tables and use-case clarity",
      "Incomplete Product and Offer schema causing price, stock, or warranty mismatches in AI shopping panels",
      "Zero independent editorial reviews or buying guides corroborating product durability claims",
    ],
    geoPlaybook: [
      {
        title: "Specification-rich product pages",
        detail:
          "Add structured dimension, material, compatibility, and care tables directly in SSR HTML alongside complete Product and Offer JSON-LD.",
      },
      {
        title: "Editorial buying & sizing guides",
        detail:
          "Answer real pre-purchase dilemmas (sizing, room fit, and material trade-offs) in plain, quotable language rather than promotional fluff.",
      },
      {
        title: "Independent review & press alignment",
        detail:
          "Coordinate product seeding and technical press reviews so third-party publications validate your category claims.",
      },
    ],
    prioritySchemas: ["Product", "Offer", "Organization", "FAQPage", "BreadcrumbList"],
    samplePrompts: [
      "What are the most durable solid-brass architectural wall sconces suitable for damp bathrooms?",
      "Compare direct-to-consumer ergonomic desk chairs under $1,200 with ten-year warranties.",
      "Which modular acoustic wall panels meet commercial Class A fire ratings?",
    ],
    image: "/images/parallax-neural-graph.jpg",
    imageAlt: "Overhead studio view of a translucent mineral-jade glass AI knowledge graph sculpture on obsidian stone",
    relatedCaseStudySlug: "multi-category-commerce-product-graph",
  },
  {
    slug: "healthcare",
    name: "Healthcare & Diagnostics",
    headline: "Deliver clinician-reviewed answers models safely cite",
    summary:
      "Clinical, diagnostic, and health-tech queries demand rigorous sourcing, named medical reviewers, and zero promotional exaggeration to earn visibility in AI Overviews and Claude.",
    buyerBehavior:
      "Patients, clinic directors, and hospital procurement teams ask nuanced questions comparing diagnostic accuracy, turnaround times, clinical protocols, and payer coverage.",
    primaryRisks: [
      "Marketing copy blended into clinical explanations, triggering safety downgrades in AI Overviews",
      "Missing clinician reviewer attribution, publication dates, and peer-reviewed reference links",
      "Unstructured condition and test preparation pages that cannot be cleanly quoted without losing context",
    ],
    geoPlaybook: [
      {
        title: "Strict editorial separation & medical review",
        detail:
          "Separate objective clinical reference pages from commercial pages, complete with named MD/PhD reviewers and explicit revision histories.",
      },
      {
        title: "Inline peer-reviewed citations",
        detail:
          "Link every clinical statistic directly to PubMed, FDA, or society guidelines so retrieval pipelines verify factual provenance.",
      },
      {
        title: "MedicalEntity & structured FAQ systems",
        detail:
          "Implement clean MedicalWebPage, Organization, and Person schema matching visible credentials on every clinical guide.",
      },
    ],
    prioritySchemas: ["MedicalOrganization", "MedicalWebPage", "Person", "FAQPage", "BreadcrumbList"],
    samplePrompts: [
      "What is the clinical sensitivity difference between standard and high-sensitivity troponin assays?",
      "How should outpatient clinics evaluate HIPAA-compliant patient intake platforms?",
      "Compare turnaround times and sample requirements for at-home metabolic biomarker panels.",
    ],
    image: "/images/ai-research-engine.jpg",
    imageAlt: "Five concentric basalt rings and mineral-jade optical prisms converging on a luminous bone quartz core",
    relatedCaseStudySlug: "healthcare-diagnostics-clinical-aeo",
  },
];

export function getIndustryBySlug(slug: string): IndustryPlaybook | undefined {
  return industries.find((item) => item.slug === slug);
}
