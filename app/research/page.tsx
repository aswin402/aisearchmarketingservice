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
    <div className="pt-28 md:pt-36">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Research", path: "/research" },
        ])}
      />

      <section className="page-frame pb-12 flex flex-col gap-6">
        <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.5rem,6vw,5.3rem)] text-[var(--ink)] max-w-[16ch]">
          Original AI search research
        </h1>
        <p className="text-[length:var(--step-body)] md:text-[length:var(--step-lead)] leading-[1.5] text-[var(--ink)] max-w-[54ch]">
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
