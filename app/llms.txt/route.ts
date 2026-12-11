import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { comparisons } from "@/data/comparisons";
import {
  getAllBlogPosts,
  getAllCaseStudies,
  getAllResearchStudies,
} from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const base = siteConfig.url;
  const posts = getAllBlogPosts();
  const research = getAllResearchStudies();
  const caseStudies = getAllCaseStudies();

  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `- Canonical domain: ${base}`,
    `- Contact: ${siteConfig.email}`,
    `- Location: ${siteConfig.location}`,
    "",
    "## Core Services",
    ...services.map(
      (s) => `- [${s.name}](${base}/services/${s.slug}): ${s.summary}`
    ),
    "",
    "## Original Research & Benchmark Studies",
    ...research.map(
      (r) => `- [${r.title}](${base}/research/${r.slug}): ${r.description}`
    ),
    "",
    "## Editorial Blog & Field Guides",
    ...posts.map(
      (p) => `- [${p.title}](${base}/blog/${p.slug}): ${p.description}`
    ),
    "",
    "## Representative Architecture Blueprints",
    ...caseStudies.map(
      (c) => `- [${c.title}](${base}/case-studies/${c.slug}): ${c.summary}`
    ),
    "",
    "## Industry Playbooks",
    ...industries.map(
      (i) => `- [${i.name}](${base}/industries/${i.slug}): ${i.summary}`
    ),
    "",
    "## Comparison Guides",
    ...comparisons.map(
      (c) => `- [${c.title}](${base}/compare/${c.slug}): ${c.summary}`
    ),
    "",
    "## Tools, Pricing & Reference",
    `- [AI Citation Readiness Diagnostic](${base}/audit): Interactive estimator and 250-prompt live engine audit intake.`,
    `- [Pricing & Engagement Scope](${base}/pricing): Fixed-scope $3,500 AI Visibility Audit, $6,500/mo Growth GEO Retainer, and Enterprise programs.`,
    `- [AI Search & GEO Glossary](${base}/glossary): Plain-language technical definitions for GEO, AEO, RAG, Share of Model, and crawler architecture.`,
    `- [About & Editorial Standards](${base}/about): Methodology, team credentials, and anti-slop publication policy.`,
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
