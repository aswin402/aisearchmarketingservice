import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { comparisons } from "@/data/comparisons";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { StickyParallaxStory } from "@/components/motion/StickyParallaxStory";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "AI Search Marketing, GEO & AEO Services",
  description:
    "Explore six core AI search marketing capabilities: Generative Engine Optimization, Answer Engine Optimization, Technical AI SEO, Entity Digital PR, Visibility Audits, and LLM Content Operations.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const serviceStoryItems = services.map((service) => ({
    id: service.slug,
    shortLabel: service.shortName,
    meta: service.group,
    metric: service.outcomes[0]?.value ?? "Full Scope",
    title: service.name,
    summary: service.summary,
    bullets: service.deliverables.slice(0, 4),
    image: service.image,
    imageAlt: service.imageAlt,
    href: `/services/${service.slug}`,
    ctaLabel: `Inspect ${service.shortName}`,
  }));

  return (
    <div className="bg-[var(--color-paper)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      {/* Header */}
      <section className="page-frame pt-12 pb-14 md:pt-16 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Six Integrated Capabilities
            </span>
            <h1 className="font-flecha-display text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.05] tracking-[-0.03em] text-[var(--color-ink)]">
              AI search services
            </h1>
            <p className="text-[18px] leading-[1.5] text-[var(--color-graphite)] max-w-[58ch]">
              Six integrated workstreams connecting server-rendered crawl health, structured entity graphs, answer-first editorial architecture, and multi-engine Share of Model telemetry.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Button
              asChild
              className="h-11 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00]"
            >
              <Link href="/audit">
                <span>Run AI readiness diagnostic</span>
                <ArrowRight className="size-4 ml-1.5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Sticky Parallax Service Showcase */}
      <StickyParallaxStory
        heading="Six core capabilities"
        intro="Scroll through each discipline to inspect its deliverables alongside its technical focus."
        headerLinkLabel="Compare pricing & scope"
        headerLinkHref="/pricing"
        items={serviceStoryItems}
        surface="surface"
        mediaSide="left"
      />

      {/* Equal-Height Industry Vertical Playbooks */}
      <section className="py-16 md:py-20 bg-[var(--color-paper)]">
        <div className="page-frame flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Sector Architecture
            </span>
            <h2 className="type-heading-lg text-[var(--color-ink)]">
              Industry playbooks
            </h2>
            <p className="text-[16px] text-[var(--color-graphite)] max-w-[54ch]">
              Retrieval thresholds, regulatory scrutiny, and third-party source weights shift sharply by vertical.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-7 flex flex-col justify-between gap-5 hover:border-[var(--color-ink)] hover:bg-[var(--color-paper)] transition-colors"
              >
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] group-hover:text-[var(--color-ember)] transition-colors">
                    {ind.name}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[var(--color-graphite)]">
                    {ind.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--color-ember)]">
                  <span>Read vertical playbook</span>
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Equal-Height Decision Comparisons Strip */}
      <section className="py-16 md:py-20 bg-[var(--color-fog)]">
        <div className="page-frame flex flex-col gap-8">
          <h2 className="type-heading-lg text-[var(--color-ink)]">
            Decision comparisons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {comparisons.map((guide) => (
              <Link
                key={guide.slug}
                href={`/compare/${guide.slug}`}
                className="group h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col justify-between gap-5 hover:border-[var(--color-ink)] transition-colors"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="text-[18px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] group-hover:text-[var(--color-ember)] transition-colors">
                    {guide.title}
                  </h3>
                  <p className="text-[14px] text-[var(--color-graphite)] leading-[1.5]">
                    {guide.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[var(--color-ember)]">
                  <span>Compare side by side</span>
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
