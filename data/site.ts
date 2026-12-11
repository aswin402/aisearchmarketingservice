export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface FooterColumn {
  title: string;
  links: NavLinkItem[];
}

export const siteConfig = {
  name: "AI Search Marketing Service",
  monumentPrimary: "AI SEARCH",
  monumentFooter: "AI SEARCH MARKETING",
  shortName: "AI Search Marketing",
  domain: "aisearchmarketingservice.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://aisearchmarketingservice.com",
  email: "hello@aisearchmarketingservice.com",
  auditEmail: "audits@aisearchmarketingservice.com",
  tagline: "Generative Engine Optimization and Answer Engine Optimization for brands that want to be cited, not buried.",
  description:
    "AI Search Marketing Service helps B2B, SaaS, fintech, and commerce teams earn verifiable citations across ChatGPT Search, Perplexity, Claude, Gemini, and Google AI Overviews.",
  location: "New York & London · Global search teams",
  foundedYear: 2025,
  primaryCta: {
    label: "Run AI Audit",
    href: "/audit",
  },
  secondaryCta: {
    label: "Read the Research",
    href: "/research",
  },
  navLinks: [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/case-studies" },
    { label: "Research", href: "/research" },
    { label: "Blog", href: "/blog" },
    { label: "Pricing", href: "/pricing" },
  ] satisfies NavLinkItem[],
  footerColumns: [
    {
      title: "Capabilities",
      links: [
        { label: "Generative Engine Optimization", href: "/services/generative-engine-optimization" },
        { label: "Answer Engine Optimization", href: "/services/answer-engine-optimization" },
        { label: "Technical AI Search & Schema", href: "/services/technical-ai-seo" },
        { label: "Entity Authority & Digital PR", href: "/services/entity-digital-pr" },
        { label: "AI Visibility Audits", href: "/services/ai-visibility-audits" },
        { label: "LLM Content Operations", href: "/services/llm-content-operations" },
      ],
    },
    {
      title: "Industries",
      links: [
        { label: "B2B SaaS & Infrastructure", href: "/industries/b2b-saas" },
        { label: "Fintech & Payments", href: "/industries/fintech" },
        { label: "Ecommerce & Direct Brands", href: "/industries/ecommerce" },
        { label: "Healthcare & Diagnostics", href: "/industries/healthcare" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Editorial Blog", href: "/blog" },
        { label: "Original Research", href: "/research" },
        { label: "AI Search Glossary", href: "/glossary" },
        { label: "GEO vs SEO Guide", href: "/compare/geo-vs-seo" },
        { label: "AEO vs GEO Guide", href: "/compare/aeo-vs-geo" },
        { label: "Citation Readiness Tool", href: "/audit" },
      ],
    },
    {
      title: "Practice",
      links: [
        { label: "About & Methodology", href: "/about" },
        { label: "Case Studies", href: "/case-studies" },
        { label: "Pricing & Scope", href: "/pricing" },
        { label: "Contact", href: "/contact" },
        { label: "llms.txt Directory", href: "/llms.txt" },
      ],
    },
  ] satisfies FooterColumn[],
  socialLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "X / Research Feed", href: "https://x.com" },
    { label: "GitHub Schema Specs", href: "https://github.com" },
  ] satisfies NavLinkItem[],
  legalLinks: [
    { label: "Editorial Standards", href: "/about#editorial-standards" },
    { label: "Crawler Index (llms.txt)", href: "/llms.txt" },
    { label: "XML Sitemap", href: "/sitemap.xml" },
  ] satisfies NavLinkItem[],
  aiEngines: [
    { id: "chatgpt", name: "ChatGPT Search", crawler: "OAI-SearchBot", shareWeight: 0.34 },
    { id: "aio", name: "Google AI Overviews", crawler: "Googlebot", shareWeight: 0.28 },
    { id: "perplexity", name: "Perplexity", crawler: "PerplexityBot", shareWeight: 0.16 },
    { id: "claude", name: "Claude Web Search", crawler: "ClaudeBot", shareWeight: 0.12 },
    { id: "gemini", name: "Google Gemini", crawler: "Google-Extended", shareWeight: 0.1 },
  ],
} as const;
