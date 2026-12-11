import type { Metadata } from "next";
import { getAllCaseStudies } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { StickyParallaxStory } from "@/components/motion/StickyParallaxStory";

export const metadata: Metadata = {
  title: "GEO & AEO Architecture Blueprints & Case Studies",
  description:
    "Inspect complete Generative Engine Optimization and Answer Engine Optimization execution blueprints across B2B SaaS, Fintech, Ecommerce, and Healthcare.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();

  const items = studies.map((study) => ({
    id: study.slug,
    meta: `${study.industry} · ${study.timeframe}`,
    metric: study.primaryMetric,
    title: study.title,
    summary: study.summary,
    bullets: study.metrics.map((m) => `${m.value} · ${m.label}`),
    image: study.coverImage,
    imageAlt: study.coverAlt,
    href: `/case-studies/${study.slug}`,
    ctaLabel: "Open full blueprint dossier",
  }));

  return (
    <div className="pt-28 md:pt-36">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/case-studies" },
        ])}
      />

      <section className="page-frame pb-12 flex flex-col gap-6">
        <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.5rem,6vw,5.3rem)] text-[var(--ink)] max-w-[16ch]">
          Selected work and blueprints
        </h1>
        <p className="text-[length:var(--step-body)] md:text-[length:var(--step-lead)] leading-[1.5] text-[var(--ink)] max-w-[56ch]">
          Instead of publishing fabricated vanity percentages, every dossier documents the exact technical crawl fixes, schema graphs, and answer-first editorial systems we deploy across four core industries.
        </p>
      </section>

      <StickyParallaxStory
        heading="Representative engagement dossiers"
        items={items}
        surface="surface"
        mediaSide="left"
      />
    </div>
  );
}
