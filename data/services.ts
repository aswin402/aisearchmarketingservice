export interface ServiceProcessStep {
  title: string;
  detail: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  group: "Retrieval & GEO" | "Technical Infrastructure" | "Authority & Telemetry";
  summary: string;
  heroStatement: string;
  whoItIsFor: string;
  deliverables: string[];
  outcomes: { label: string; value: string; note: string }[];
  process: ServiceProcessStep[];
  faq: ServiceFaq[];
  image: string;
  imageAlt: string;
  relatedCaseStudySlug: string;
  relatedBlogSlugs: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "generative-engine-optimization",
    name: "Generative Engine Optimization",
    shortName: "GEO Strategy",
    group: "Retrieval & GEO",
    summary:
      "Structure your site, claims, and third-party evidence so ChatGPT Search, Perplexity, Claude, and Gemini cite your brand in buyer recommendations.",
    heroStatement:
      "Generative engines do not rank ten pages. They synthesize three to five sources into a single recommendation. We engineer your pages and entity footprint to be the source models quote.",
    whoItIsFor:
      "B2B SaaS, technical platforms, and high-consideration service brands whose buyers ask AI tools for vendor shortlists before visiting Google.",
    deliverables: [
      "250-prompt commercial visibility baseline across five AI answer engines",
      "Prompt-to-source citation gap matrix against your five closest category rivals",
      "Passage-level rewriting of core commercial, comparison, and category pages",
      "Original data assets and comparison tables designed for direct LLM extraction",
      "Monthly Share of Model and citation-source drift reporting",
    ],
    outcomes: [
      { label: "Target Engines", value: "5", note: "ChatGPT Search, AI Overviews, Perplexity, Claude, Gemini" },
      { label: "Prompt Panel", value: "250+", note: "Buyer-intent prompts tracked across personas and stages" },
      { label: "Cadence", value: "Bi-weekly", note: "Citation audits and iterative passage optimization" },
    ],
    process: [
      {
        title: "Map real buyer prompts",
        detail:
          "We cluster how your buyers actually ask AI engines to compare vendors, verify security, check pricing, and shortlist alternatives.",
      },
      {
        title: "Audit citation leakage",
        detail:
          "We log every URL answer engines fetch behind the scenes versus the domains they explicitly name, exposing where your claims are borrowed without credit.",
      },
      {
        title: "Rebuild priority commercial pages",
        detail:
          "We restructure priority pages with crisp opening definitions, verifiable numbers, neutral comparison tables, and clean heading hierarchies.",
      },
      {
        title: "Reinforce external consensus",
        detail:
          "We align documentation, review platforms, and editorial citations so models encounter consistent facts across independent sources.",
      },
    ],
    faq: [
      {
        question: "How is GEO different from traditional SEO?",
        answer:
          "Traditional SEO focuses on ranking URLs for discrete keywords in ten blue links. GEO focuses on earning passage extraction, entity trust, and inline citations when an LLM synthesizes an answer across multiple retrieved sources.",
      },
      {
        question: "Does GEO replace our existing Google SEO program?",
        answer:
          "No. Strong crawlability, clear internal linking, and topical depth feed both Google organic rankings and retrieval-augmented AI systems. GEO builds on technical SEO rather than discarding it.",
      },
      {
        question: "How long does it take to observe movement in AI citations?",
        answer:
          "Live-search engines such as ChatGPT Search, Perplexity, and Google AI Overviews reflect technical fixes and restructured pages within three to six weeks, while broader entity consensus compounds across two to four quarters.",
      },
    ],
    image: "/images/ai-pillar-citation.jpg",
    imageAlt: "Precision optical lenses converging mineral-jade light beams through frosted glass prisms",
    relatedCaseStudySlug: "enterprise-b2b-saas-citation-architecture",
    relatedBlogSlugs: [
      "generative-engine-optimization-complete-playbook",
      "how-chatgpt-search-and-perplexity-choose-citations",
    ],
  },
  {
    slug: "answer-engine-optimization",
    name: "Answer Engine Optimization",
    shortName: "Answer Engine Optimization",
    group: "Retrieval & GEO",
    summary:
      "Turn dense product documentation, landing pages, and editorial guides into answer-first structures built for zero-click synthesis and Google AI Overviews.",
    heroStatement:
      "When a page buries its conclusion under four paragraphs of warm-up copy, answer engines skip it. We organize every high-intent page around immediate, quotable precision.",
    whoItIsFor:
      "Marketing and documentation teams with strong domain authority whose pages rank on page one yet get bypassed inside Google AI Overviews and featured answers.",
    deliverables: [
      "Answer-first editorial architecture for core product, category, and support hubs",
      "Self-contained 40-to-70-word passage blocks engineered for clean extraction",
      "Structured comparison matrices and buyer decision tables without fluff",
      "Verified FAQ clusters paired with accurate FAQPage JSON-LD",
      "Author credential blocks and visible editorial timestamps across all hubs",
    ],
    outcomes: [
      { label: "Passage Window", value: "45–65w", note: "Optimal direct-answer density for retrieval chunks" },
      { label: "Content Audit", value: "Top 100", note: "URLs scored for extractability and overlap" },
      { label: "Schema Match", value: "100%", note: "Strict alignment between visible answers and JSON-LD" },
    ],
    process: [
      {
        title: "Identify AI Overview triggers",
        detail:
          "We isolate the queries where Google AI Overviews or Perplexity already synthesize answers and show which passages currently supply those facts.",
      },
      {
        title: "Strip filler and ambiguity",
        detail:
          "We cut vague intros, subjective superlatives, and buried definitions so every section answers a concrete question in its opening lines.",
      },
      {
        title: "Build topic-cluster coherence",
        detail:
          "We link parent pillar guides directly to narrow sub-pages so answer engines read clear topical depth with minimal crawl hops.",
      },
      {
        title: "Test extraction weekly",
        detail:
          "We verify how updated passages render inside synthesized responses and refine phrasing where models misattribute or truncate claims.",
      },
    ],
    faq: [
      {
        question: "If an AI engine answers the question directly, why do we still get qualified clicks?",
        answer:
          "Informational top-of-funnel clicks have declined, but commercial buyers who see a brand cited as the primary authority click through at much higher conversion intent to inspect pricing, documentation, or request a demo.",
      },
      {
        question: "Do we need to rewrite our entire blog from scratch?",
        answer:
          "Rarely. Most teams see the fastest gains by restructuring the top 20 to 40 revenue-adjacent pages and pruning redundant thin posts that dilute entity clarity.",
      },
    ],
    image: "/images/parallax-neural-graph.jpg",
    imageAlt: "Physical 3D mineral-jade glass AI knowledge graph sculpture resting on dark obsidian stone",
    relatedCaseStudySlug: "healthcare-diagnostics-clinical-aeo",
    relatedBlogSlugs: [
      "answer-engine-optimization-vs-traditional-seo",
      "restructuring-b2b-content-for-rag-retrieval",
    ],
  },
  {
    slug: "technical-ai-seo",
    name: "Technical AI Search & Schema",
    shortName: "Technical AI SEO",
    group: "Technical Infrastructure",
    summary:
      "Resolve server-side rendering gaps, crawler directives, llms.txt governance, and connected JSON-LD entity graphs so AI bots parse your site accurately.",
    heroStatement:
      "Most AI search bots do not execute heavy client-side JavaScript or wait for slow hydration. If your core copy and schema are hidden from crawlers, your brand does not exist at retrieval time.",
    whoItIsFor:
      "Engineering and growth teams running modern Next.js, headless CMS, documentation portals, or large ecommerce catalogs with crawlability or entity gaps.",
    deliverables: [
      "Server-log audit of OAI-SearchBot, PerplexityBot, ClaudeBot, and Googlebot behavior",
      "Granular robots.txt and dynamic llms.txt specification aligned to legal and growth policy",
      "Connected @graph JSON-LD architecture (Organization, Service, Product, Article, Person, FAQPage)",
      "SSR / static HTML verification ensuring zero critical content depends on client-side JS",
      "Canonical consolidation, crawl-depth compression, and Core Web Vitals optimization",
    ],
    outcomes: [
      { label: "Crawler Coverage", value: "6 Bots", note: "Logged and verified across server access telemetry" },
      { label: "Graph Integrity", value: "0 Errors", note: "Validated against Schema.org and Google Rich Results" },
      { label: "HTML Delivery", value: "SSR First", note: "Core prose and data present in raw document payload" },
    ],
    process: [
      {
        title: "Inspect raw HTML and server logs",
        detail:
          "We examine what AI crawlers actually fetch, where WAF rules or rate limits accidentally block legitimate search bots, and where JS hides key text.",
      },
      {
        title: "Deploy crawler governance",
        detail:
          "We separate search retrieval bots from training crawlers in robots.txt and publish a curated, machine-maintained llms.txt directory.",
      },
      {
        title: "Connect the entity graph",
        detail:
          "We replace disconnected schema snippets with a unified @id-linked JSON-LD graph connecting organization, authors, products, and citations.",
      },
      {
        title: "Monitor regressions in CI",
        detail:
          "We establish automated schema and HTML-snapshot checks so product releases never strip structured data or break canonicals.",
      },
    ],
    faq: [
      {
        question: "Can we allow ChatGPT Search without allowing model training?",
        answer:
          "Yes. OpenAI separates OAI-SearchBot (live retrieval for ChatGPT Search) from GPTBot (model training). We configure robots.txt policies that reflect your exact legal and visibility preferences.",
      },
      {
        question: "Does llms.txt actually move the needle?",
        answer:
          "llms.txt is not a shortcut for weak content, but it gives developer tools, coding agents, and retrieval crawlers a clean, curated index of your canonical documentation and pricing without noisy navigation chrome.",
      },
    ],
    image: "/images/ai-pillar-crawler.jpg",
    imageAlt: "Anodized dark green-black AI compute blades with titanium cooling fins and optical fiber lines",
    relatedCaseStudySlug: "multi-category-commerce-product-graph",
    relatedBlogSlugs: [
      "llms-txt-and-ai-crawler-architecture",
      "schema-markup-entity-graphs-for-llms",
    ],
  },
  {
    slug: "entity-digital-pr",
    name: "Entity Authority & Digital PR",
    shortName: "Entity & Digital PR",
    group: "Authority & Telemetry",
    summary:
      "Build verifiable off-site consensus across trade publications, analyst lists, community threads, and knowledge bases that LLMs trust when recommending vendors.",
    heroStatement:
      "Answer engines rarely take a brand's homepage at face value. They cross-check your claims against independent publications, comparison lists, and technical communities before naming you.",
    whoItIsFor:
      "Category challengers and established B2B brands whose product outperforms competitors, yet who are missing from the third-party sources LLMs repeatedly cite.",
    deliverables: [
      "Citation-source audit mapping the exact third-party domains driving recommendations in your category",
      "Original benchmark research campaigns engineered to earn editorial citations and links",
      "Entity consistency cleanup across Wikidata, Crunchbase, G2, GitHub, and directory profiles",
      "Authentic subject-matter participation strategy for Reddit and specialized practitioner forums",
      "Digital PR placement targeting high-authority comparison guides and trade journals",
    ],
    outcomes: [
      { label: "Source Mapping", value: "Top 50", note: "Highest-weight third-party domains in your niche" },
      { label: "Entity Sync", value: "Unified", note: "Consistent facts, pricing, and positioning everywhere" },
      { label: "Authority Asset", value: "Quarterly", note: "Primary data report designed for press and LLM citation" },
    ],
    process: [
      {
        title: "Reverse-engineer cited domains",
        detail:
          "We extract every third-party URL cited by ChatGPT, Perplexity, and AI Overviews across your buying prompts to see who shapes category consensus.",
      },
      {
        title: "Produce primary data worth quoting",
        detail:
          "We help you publish concrete industry benchmarks and transparent methodologies that journalists and models both prefer over opinion pieces.",
      },
      {
        title: "Earn durable editorial mentions",
        detail:
          "We run focused outreach to trade editors, analysts, and technical publishers rather than purchasing disposable guest-post links.",
      },
      {
        title: "Track sentiment and co-occurrence",
        detail:
          "We measure how frequently your brand appears alongside category-defining attributes and competitor alternatives.",
      },
    ],
    faq: [
      {
        question: "Why do Reddit and review platforms show up so often in AI search answers?",
        answer:
          "Both Google and independent AI retrieval pipelines weight human practitioner discussions and structured comparison reviews heavily when users ask evaluative questions like 'best tool for X' or 'X vs Y'.",
      },
      {
        question: "Do you post fake astroturf comments on Reddit?",
        answer:
          "Never. Astroturfing violates community norms, gets flagged quickly, and damages brand trust. We coach subject-matter experts on transparent participation and focus on earning genuine external references.",
      },
    ],
    image: "/images/ai-pillar-entity.jpg",
    imageAlt: "Floating obsidian compute monoliths connected by mineral-jade fiber-optic entity lattice tubes",
    relatedCaseStudySlug: "regulated-fintech-entity-authority",
    relatedBlogSlugs: [
      "reddit-digital-pr-and-third-party-consensus",
      "generative-engine-optimization-complete-playbook",
    ],
  },
  {
    slug: "ai-visibility-audits",
    name: "AI Visibility Audits",
    shortName: "AI Visibility Audits",
    group: "Authority & Telemetry",
    summary:
      "A fixed-scope, three-week diagnostic measuring your Share of Model, citation leakage, technical crawler access, and prioritized 90-day roadmap.",
    heroStatement:
      "Before committing to a retainer, see the exact prompts where buyers ask about your category, which competitors get recommended instead, and the specific URLs causing it.",
    whoItIsFor:
      "CMOs, VPs of Marketing, and Heads of SEO who need an executive-ready baseline and an actionable technical roadmap before scaling investment.",
    deliverables: [
      "Multi-engine prompt test across 250 commercial, evaluative, and comparison queries",
      "Competitor Share of Model and brand sentiment comparison report",
      "Citation leakage dossier: pages engines retrieve without linking or naming your brand",
      "Technical crawler, SSR, robots.txt, llms.txt, and JSON-LD gap inspection",
      "Prioritized 90-day implementation blueprint ready for internal or agency execution",
    ],
    outcomes: [
      { label: "Turnaround", value: "3 Weeks", note: "From kickoff to executive presentation and roadmap" },
      { label: "Prompt Depth", value: "250", note: "Tested across ChatGPT, Perplexity, AI Overviews, Claude, Gemini" },
      { label: "Deliverable", value: "Full Spec", note: "Page-level tickets engineering and editorial can ship immediately" },
    ],
    process: [
      {
        title: "Define commercial prompt sets",
        detail:
          "We work with your sales and marketing leads to build prompt sets mirrored on real discovery calls, RFP questions, and competitor comparisons.",
      },
      {
        title: "Run multi-engine telemetry",
        detail:
          "We execute repeated prompt runs across five AI engines to separate consistent brand presence from single-run stochastic noise.",
      },
      {
        title: "Inspect technical and off-site signals",
        detail:
          "We pair prompt outputs with crawl logs, schema graphs, and third-party source lists so every visibility gap ties to a concrete root cause.",
      },
      {
        title: "Present a 90-day plan",
        detail:
          "We walk your leadership, SEO, and engineering teams through the highest-impact fixes ranked by effort and pipeline impact.",
      },
    ],
    faq: [
      {
        question: "Can our in-house team execute the audit roadmap without hiring you on retainer?",
        answer:
          "Yes. Every audit is built as a standalone, self-contained specification with exact schema templates, page briefs, and technical tickets your own team can ship.",
      },
      {
        question: "How do you account for randomness in LLM responses?",
        answer:
          "A single ChatGPT prompt is noisy. We run each prompt multiple times across clean sessions and track citation frequency distributions rather than screenshots of one lucky response.",
      },
    ],
    image: "/images/ai-pillar-telemetry.jpg",
    imageAlt: "Cylindrical glass optical scanner casting mineral-jade measurement grids onto dark basalt strata",
    relatedCaseStudySlug: "enterprise-b2b-saas-citation-architecture",
    relatedBlogSlugs: [
      "measuring-share-of-model-and-ai-pipeline",
      "how-chatgpt-search-and-perplexity-choose-citations",
    ],
  },
  {
    slug: "llm-content-operations",
    name: "LLM Content Operations",
    shortName: "LLM Content Ops",
    group: "Retrieval & GEO",
    summary:
      "Editorial production built for both discriminating human buyers and RAG retrieval: research reports, comparison hubs, technical guides, and refresh programs.",
    heroStatement:
      "Generic AI-written blog spam gets filtered out by search engines and ignored by buyers. We produce deeply researched editorial hubs with real numbers, plain language, and strict human editing.",
    whoItIsFor:
      "Growth-stage and enterprise brands needing a dependable editorial partner to publish high-authority GEO guides, industry benchmarks, and product comparison pages every month.",
    deliverables: [
      "Topic-cluster architecture mapped to revenue-generating commercial intent",
      "Human-researched editorial guides interviewed with your internal subject-matter experts",
      "Quarterly original data studies and benchmark tables built to earn organic citations",
      "Structured comparison and alternative hubs written with credible objectivity",
      "Scheduled refresh cycles keeping timestamps, statistics, and citations current",
    ],
    outcomes: [
      { label: "Editorial Rule", value: "Zero Slop", note: "Human-researched, fact-checked, SME-reviewed prose" },
      { label: "Refresh Cycle", value: "Quarterly", note: "Freshness updates protecting high-value citation slots" },
      { label: "Format Mix", value: "4 Types", note: "Pillars, comparisons, primary studies, technical glossaries" },
    ],
    process: [
      {
        title: "Interview your internal experts",
        detail:
          "Every piece begins with a 25-minute call with your engineers, founders, or solutions architects so the content carries insights competitors cannot copy.",
      },
      {
        title: "Architect for dual readership",
        detail:
          "We pair scannable executive prose with clean definition blocks, structured tables, and explicit source links that RAG pipelines parse cleanly.",
      },
      {
        title: "Audit for AI-writing clichés",
        detail:
          "Every draft passes a strict editorial pass eliminating vague filler, puffed-up adjectives, and unverified claims before publication.",
      },
      {
        title: "Maintain citation freshness",
        detail:
          "We monitor which pages begin losing citations as dates age and update underlying data before competitors displace them.",
      },
    ],
    faq: [
      {
        question: "Do you use AI to mass-produce blog articles?",
        answer:
          "No. Mass-generated articles repeat consensus averages and rarely earn durable links or LLM citations. Our articles are researched, structured, and edited by domain writers using primary data and SME interviews.",
      },
      {
        question: "How many articles do we need per month?",
        answer:
          "Most B2B teams see stronger pipeline returns publishing four to six deeply researched, structurally complete assets per month than thirty shallow posts.",
      },
    ],
    image: "/images/ai-research-engine.jpg",
    imageAlt: "Five concentric basalt rings and mineral-jade prisms converging around a warm-bone quartz core",
    relatedCaseStudySlug: "regulated-fintech-entity-authority",
    relatedBlogSlugs: [
      "restructuring-b2b-content-for-rag-retrieval",
      "answer-engine-optimization-vs-traditional-seo",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((item) => item.slug === slug);
}
