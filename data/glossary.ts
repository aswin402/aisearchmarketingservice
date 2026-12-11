export interface GlossaryTerm {
  slug: string;
  term: string;
  acronym?: string;
  category: "Optimization" | "Technical" | "Measurement" | "Authority";
  definition: string;
  whyItMatters: string;
  example: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "generative-engine-optimization",
    term: "Generative Engine Optimization",
    acronym: "GEO",
    category: "Optimization",
    definition:
      "The practice of structuring owned web content, technical metadata, and third-party brand evidence so AI search engines retrieve, synthesize, and explicitly cite a brand in generated answers.",
    whyItMatters:
      "As buyers ask ChatGPT, Perplexity, Claude, and Google AI Overviews to compare vendors directly, brands absent from synthesized answers lose pipeline before a click ever occurs.",
    example:
      "Rewriting a product comparison page with verifiable benchmarks, clear definitions, and Product JSON-LD so Perplexity cites the brand as source [1].",
  },
  {
    slug: "answer-engine-optimization",
    term: "Answer Engine Optimization",
    acronym: "AEO",
    category: "Optimization",
    definition:
      "Formatting pages around direct, unambiguous answers (typically opening each section with a self-contained 40-to-65-word explanation) so search engines and voice systems extract accurate summaries.",
    whyItMatters:
      "Answer-first structure reduces ambiguity for both retrieval chunkers and busy executive readers.",
    example:
      "Placing a two-sentence definition and specification table directly under an H2 instead of burying the answer after 400 words of narrative preamble.",
  },
  {
    slug: "share-of-model",
    term: "Share of Model",
    acronym: "SoM",
    category: "Measurement",
    definition:
      "The percentage of relevant commercial prompts across target AI engines in which a brand is mentioned or cited compared with its direct category competitors.",
    whyItMatters:
      "Replaces static single-keyword rank tracking with a reliable measure of visibility across probabilistic conversational outputs.",
    example:
      "Appearing in 38% of 250 repeated B2B treasury software prompts across ChatGPT Search and Perplexity versus 24% for the nearest rival.",
  },
  {
    slug: "citation-leakage",
    term: "Citation Leakage",
    category: "Measurement",
    definition:
      "Occurs when an AI search engine retrieves and paraphrases data or explanations from your page during answer generation without crediting your brand or displaying a clickable source link.",
    whyItMatters:
      "Reveals content that has high semantic relevance but weak brand-entity anchoring or generic phrasing that models treat as unattributed common knowledge.",
    example:
      "Server logs show OAI-SearchBot fetching your benchmark guide, yet the generated answer quotes your statistics without naming your company.",
  },
  {
    slug: "llms-txt",
    term: "llms.txt Specification",
    category: "Technical",
    definition:
      "A standardized plain-text Markdown manifest served at /llms.txt that lists a website's canonical guides, documentation, services, and research URLs in a clean format easy for LLMs and agents to read.",
    whyItMatters:
      "Gives retrieval tools and AI coding or research agents a deterministic map of your highest-value pages without navigation clutter.",
    example:
      "Publishing https://aisearchmarketingservice.com/llms.txt linking directly to service architectures, benchmark studies, and editorial guides.",
  },
  {
    slug: "retrieval-augmented-generation",
    term: "Retrieval-Augmented Generation",
    acronym: "RAG",
    category: "Technical",
    definition:
      "The two-stage pipeline used by live AI search engines: first fetching relevant web passages from a search index, then passing those retrieved chunks to a language model to synthesize a cited answer.",
    whyItMatters:
      "Unlike static pre-training data, RAG operates in real time, meaning technical fixes and updated passages can earn citations within weeks.",
    example:
      "ChatGPT Search querying web indices via OAI-SearchBot, extracting three benchmark tables, and generating an inline-cited summary.",
  },
  {
    slug: "entity-disambiguation",
    term: "Entity Disambiguation",
    category: "Authority",
    definition:
      "Establishing an unambiguous machine-readable identity for a brand, product, or author using consistent naming, canonical URLs, @id schema graphs, and sameAs links to trusted knowledge bases.",
    whyItMatters:
      "Prevents LLMs from conflating similarly named companies or attributing your product capabilities to an outdated competitor profile.",
    example:
      "Linking Organization JSON-LD via @id and sameAs properties to official LinkedIn, GitHub, Crunchbase, and Wikidata records.",
  },
  {
    slug: "oai-searchbot",
    term: "OAI-SearchBot",
    category: "Technical",
    definition:
      "OpenAI's dedicated web crawler used to discover and index pages for live search results and citations in ChatGPT Search, distinct from GPTBot (which collects training corpora).",
    whyItMatters:
      "Blocking OAI-SearchBot in robots.txt removes your pages from live ChatGPT Search citations even if your site ranks first on Google.",
    example:
      "Explicitly allowing User-agent: OAI-SearchBot in robots.txt while deciding separately on GPTBot training access.",
  },
  {
    slug: "perplexitybot",
    term: "PerplexityBot",
    category: "Technical",
    definition:
      "The crawler powering Perplexity's search index and real-time answer retrieval, known for surfacing numbered inline source links alongside synthesized responses.",
    whyItMatters:
      "Perplexity shows one of the highest explicit source-citation rates among AI search platforms, driving high-intent referral traffic.",
    example:
      "Monitoring PerplexityBot HTTP 200 status codes and ensuring SSR HTML includes full article prose and data tables.",
  },
  {
    slug: "passage-extractability",
    term: "Passage Extractability",
    category: "Optimization",
    definition:
      "The degree to which individual sections of a web page remain clear, factual, and grammatically self-contained when sliced out of context by a semantic chunker.",
    whyItMatters:
      "Retrieval pipelines break long pages into chunks of roughly 150–400 tokens. Pronouns without clear antecedents or buried caveats degrade retrieval scores.",
    example:
      "Naming the exact framework and scope in the first sentence under each H2 rather than writing 'As noted above, this approach works best.'",
  },
  {
    slug: "third-party-consensus",
    term: "Third-Party Consensus",
    category: "Authority",
    definition:
      "The aggregate agreement across independent websites (trade press, G2/Capterra reviews, Reddit threads, analyst reports, and industry directories) regarding what a brand does and who it serves best.",
    whyItMatters:
      "LLMs discount self-promotional claims on a vendor's own homepage unless corroborated by independent sources.",
    example:
      "Consistent positioning across a brand's own technical docs, three trade-press benchmarks, and active practitioner reviews.",
  },
  {
    slug: "json-ld-graph",
    term: "Connected JSON-LD @graph",
    category: "Technical",
    definition:
      "A single structured-data block using @graph and persistent @id references to connect Organization, WebSite, Service, Article, Person, and FAQPage entities cleanly.",
    whyItMatters:
      "Replaces fragmented, disconnected schema tags with explicit machine-readable relationships between publisher, author credentials, and page claims.",
    example:
      "Connecting an Article node's author property to a Person @id and its publisher property to the site's root Organization @id.",
  },
  {
    slug: "prompt-to-source-mapping",
    term: "Prompt-to-Source Mapping",
    category: "Measurement",
    definition:
      "The diagnostic workflow of testing commercial buyer prompts across multiple AI engines and cataloging every exact URL retrieved and cited for each prompt cluster.",
    whyItMatters:
      "Shows precisely which competitor pages, directories, or articles must be outperformed or earned to capture citation share.",
    example:
      "Mapping 250 B2B buyer prompts and discovering that 42% of Perplexity citations come from five specific technical comparison domains.",
  },
  {
    slug: "zero-click-influence",
    term: "Zero-Click Brand Influence",
    category: "Measurement",
    definition:
      "Commercial pipeline impact generated when buyers learn about, shortlist, and trust a brand inside an AI answer without clicking a referral link in that exact session.",
    whyItMatters:
      "Analytics tools often attribute these buyers to Direct or Branded Search later, making self-reported attribution and Share of Model essential.",
    example:
      "A prospect reads a ChatGPT vendor comparison on Monday and types the brand's domain directly into their browser on Wednesday to book a demo.",
  },
  {
    slug: "semantic-chunking",
    term: "Semantic Chunking",
    category: "Technical",
    definition:
      "How AI search pipelines divide web documents into logical topic blocks (usually along HTML heading boundaries) before embedding and scoring them against a user's prompt.",
    whyItMatters:
      "Clean semantic HTML (<article>, logical H1–H3 nesting, real <table> markup) directly improves how cleanly a page is segmented for retrieval.",
    example:
      "Using semantic HTML tables instead of CSS flexbox grids for specification comparisons so parsers preserve row-column relationships.",
  },
  {
    slug: "freshness-decay",
    term: "Citation Freshness Decay",
    category: "Measurement",
    definition:
      "The measurable drop in AI search citations experienced by guides, benchmarks, and pricing comparisons as publication timestamps and underlying figures age.",
    whyItMatters:
      "Retrieval systems explicitly weight recency for fast-moving software, pricing, and regulatory queries.",
    example:
      "Refreshing annual benchmark tables and updating visible modified dates to prevent newer competitor reports from displacing existing citations.",
  },
];
