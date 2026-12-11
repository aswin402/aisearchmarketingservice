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
    <div className="bg-[var(--color-paper)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/case-studies" },
        ])}
      />

      <section className="page-frame pt-12 pb-12 md:pt-16 md:pb-14 flex flex-col gap-4">
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
          <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
          Representative Architecture Dossiers
        </span>
        <h1 className="font-flecha-display text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.05] tracking-[-0.03em] text-[var(--color-ink)] max-w-[18ch]">
          Selected work and blueprints
        </h1>
        <p className="text-[18px] leading-[1.5] text-[var(--color-graphite)] max-w-[58ch]">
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
