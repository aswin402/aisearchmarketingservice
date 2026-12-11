import { siteConfig } from "@/data/site";
import type { AuthorProfile } from "@/data/authors";

export function buildOrganizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        email: siteConfig.email,
        description: siteConfig.description,
        foundingDate: String(siteConfig.foundedYear),
        sameAs: siteConfig.socialLinks.map((s) => s.href),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: siteConfig.email,
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.url}/#organization`,
        },
      },
    ],
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function buildFaqSchema(items: { question: string; answer: string }[]) {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildServiceSchema(service: {
  name: string;
  slug: string;
  summary: string;
  deliverables: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}/services/${service.slug}#service`,
    name: service.name,
    description: service.summary,
    url: `${siteConfig.url}/services/${service.slug}`,
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    serviceType: service.name,
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name} Deliverables`,
      itemListElement: service.deliverables.map((deliverable) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: deliverable,
        },
      })),
    },
  };
}

export function buildArticleSchema(params: {
  title: string;
  description: string;
  urlPath: string;
  publishedAt: string;
  updatedAt: string;
  image: string;
  author: AuthorProfile;
  type?: "BlogPosting" | "Article";
}) {
  return {
    "@context": "https://schema.org",
    "@type": params.type ?? "BlogPosting",
    headline: params.title,
    description: params.description,
    url: `${siteConfig.url}${params.urlPath}`,
    datePublished: params.publishedAt,
    dateModified: params.updatedAt,
    image: `${siteConfig.url}${params.image}`,
    author: {
      "@type": "Person",
      name: params.author.name,
      jobTitle: params.author.role,
      description: params.author.credentials,
      sameAs: params.author.sameAs,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}${params.urlPath}`,
    },
  };
}

export function buildGlossarySchema(
  terms: { slug: string; term: string; definition: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${siteConfig.url}/glossary#termset`,
    name: "AI Search Marketing, GEO, and AEO Glossary",
    url: `${siteConfig.url}/glossary`,
    hasDefinedTerm: terms.map((item) => ({
      "@type": "DefinedTerm",
      name: item.term,
      description: item.definition,
      url: `${siteConfig.url}/glossary#${item.slug}`,
    })),
  };
}
