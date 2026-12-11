export interface AuthorProfile {
  slug: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  focusAreas: string[];
  sameAs: string[];
}

export const authors: Record<string, AuthorProfile> = {
  "elena-kovacs": {
    slug: "elena-kovacs",
    name: "Elena Kovacs",
    role: "Managing Partner, Retrieval Architecture",
    credentials: "12 years in technical search engineering, structured knowledge graphs, and B2B organic growth.",
    bio: "Elena leads technical crawler audits, entity disambiguation, and schema systems at AI Search Marketing Service. Before founding the practice, she architected organic acquisition programs for developer infrastructure and enterprise SaaS companies.",
    focusAreas: ["Technical AI SEO", "JSON-LD Knowledge Graphs", "Crawler Logs & llms.txt"],
    sameAs: ["https://www.linkedin.com"],
  },
  "marcus-okafor": {
    slug: "marcus-okafor",
    name: "Marcus Okafor",
    role: "Head of Editorial Strategy & AEO",
    credentials: "Former B2B research editor specializing in answer-first documentation and original benchmark studies.",
    bio: "Marcus directs content architecture, citation testing, and primary benchmark studies. His work turns sprawling legacy blogs into tight, extractable knowledge hubs that answer engines consistently reference.",
    focusAreas: ["Answer Engine Optimization", "RAG Content Structure", "Original Research"],
    sameAs: ["https://www.linkedin.com"],
  },
  "priya-nair": {
    slug: "priya-nair",
    name: "Priya Nair",
    role: "Director of Entity Authority & Telemetry",
    credentials: "Specializes in multi-engine citation measurement, digital PR, and third-party brand consensus.",
    bio: "Priya builds prompt-testing panels and citation attribution pipelines across ChatGPT Search, Perplexity, Claude, and Google AI Overviews. She advises marketing teams on off-site authority and share-of-model reporting.",
    focusAreas: ["Share of Model Telemetry", "Digital PR for LLMs", "Attribution & Pipeline"],
    sameAs: ["https://www.linkedin.com"],
  },
};

export function getAuthor(slug: string): AuthorProfile {
  return authors[slug] ?? authors["elena-kovacs"];
}
