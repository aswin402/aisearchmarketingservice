import type { Metadata } from "next";
import { getAllResearchStudies } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { StickyParallaxStory } from "@/components/motion/StickyParallaxStory";

export const metadata: Metadata = {
  title: "Original AI Search Research & Citation Benchmarks",
  description:
    "Empirical studies and retrieval methodology reports examining how ChatGPT Search, Google AI Overviews, Perplexity, Claude, and Gemini choose citations.",
  alternates: { canonical: "/research" },
};

export default function ResearchIndexPage() {
  const studies = getAllResearchStudies();

  const items = studies.map((study) => ({
    id: study.slug,
    meta: `${study.sampleSize} · Updated ${study.updatedAt}`,
    metric: study.metrics[0]?.value ?? "Primary Study",
    title: study.title,
    summary: study.tldr,
    bullets: study.metrics.map((m) => `${m.value} · ${m.label}`),
    image: study.coverImage,
    imageAlt: study.coverAlt,
    href: `/research/${study.slug}`,
    ctaLabel: "Read full benchmark report",
  }));

  return (
    <div className="bg-[var(--color-paper)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Research", path: "/research" },
        ])}
      />

      <section className="page-frame pt-12 pb-12 md:pt-16 md:pb-14 flex flex-col gap-4">
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
          <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
          Primary Benchmark Datasets
        </span>
        <h1 className="font-flecha-display text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.05] tracking-[-0.03em] text-[var(--color-ink)] max-w-[18ch]">
          Original AI search research
        </h1>
        <p className="text-[18px] leading-[1.5] text-[var(--color-graphite)] max-w-[58ch]">
          Repeatable studies examining source-type citation distributions, Google AI Overview query fan-out, and how B2B buyers write multi-constraint prompts before talking to sales.
        </p>
      </section>

      <StickyParallaxStory
        heading="Published benchmark studies"
        items={items}
        surface="surface"
        mediaSide="right"
      />
    </div>
  );
}
