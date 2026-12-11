import type { Metadata } from "next";
import Link from "next/link";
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
    <div className="pt-28 md:pt-36">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      {/* Header */}
      <section className="page-frame pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-5">
            <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.4rem,5.4vw,4.8rem)] text-[var(--ink)]">
              AI search services
            </h1>
            <p className="text-[length:var(--step-body)] md:text-[length:var(--step-lead)] leading-[1.5] text-[var(--ink)] max-w-[54ch]">
              Six integrated workstreams connecting server-rendered crawl health, structured entity graphs, answer-first editorial architecture, and multi-engine Share of Model telemetry.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Button
              asChild
              className="h-12 px-7 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium hover:bg-[var(--ink)] hover:text-[var(--bg)]"
            >
              <Link href="/audit">Run AI Readiness Diagnostic</Link>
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
      <section className="py-20 md:py-28 bg-[var(--bg)]">
        <div className="page-frame flex flex-col gap-12">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-[length:var(--step-head)] font-bold tracking-[-0.03em] text-[var(--ink)]">
              Industry playbooks
            </h2>
            <p className="text-[length:var(--step-body)] text-[var(--ink)] max-w-[52ch]">
              Retrieval thresholds, regulatory scrutiny, and third-party source weights shift sharply by vertical.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {industries.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group h-full bg-[var(--surface)] p-7 md:p-9 flex flex-col justify-between gap-6 hover:bg-[var(--surface-raised)] transition-colors"
              >
                <div className="flex flex-col gap-3">
                  <h3 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)] group-hover:text-[var(--accent-brand)] transition-colors">
                    {ind.name}
                  </h3>
                  <p className="text-[length:var(--step-body)] leading-relaxed text-[var(--ink)]">
                    {ind.summary}
                  </p>
                </div>
                <span className="text-[length:var(--step-small)] font-medium text-[var(--accent-brand)] underline underline-offset-4">
                  Read vertical playbook
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Equal-Height Decision Comparisons Strip */}
      <section className="py-20 bg-[var(--surface)]">
        <div className="page-frame flex flex-col gap-10">
          <h2 className="font-display text-[length:var(--step-head)] font-bold tracking-[-0.025em] text-[var(--ink)]">
            Decision comparisons
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {comparisons.map((guide) => (
              <Link
                key={guide.slug}
                href={`/compare/${guide.slug}`}
                className="h-full bg-[var(--bg)] p-7 flex flex-col justify-between gap-5 hover:bg-[var(--surface-raised)] transition-colors"
              >
                <div className="flex flex-col gap-2.5">
                  <h3 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
                    {guide.title}
                  </h3>
                  <p className="text-[length:var(--step-small)] text-[var(--ink)] leading-relaxed">
                    {guide.summary}
                  </p>
                </div>
                <span className="text-[length:var(--step-small)] font-medium text-[var(--accent-brand)] underline underline-offset-4">
                  Compare side by side
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
