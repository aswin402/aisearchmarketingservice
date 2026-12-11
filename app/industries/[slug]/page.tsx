import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getIndustryBySlug, industries } from "@/data/industries";
import { getCaseStudyBySlug } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ParallaxImageFrame } from "@/components/motion/ScrollPrimitives";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return industries.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) return {};
  return {
    title: `${ind.name} AI Search & GEO Playbook`,
    description: ind.summary,
    alternates: { canonical: `/industries/${ind.slug}` },
  };
}

export default async function IndustryPlaybookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const relatedBlueprint = getCaseStudyBySlug(industry.relatedCaseStudySlug);

  return (
    <div className="bg-[var(--color-paper)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ])}
      />

      {/* Equal-Height Hero Split */}
      <section className="page-frame pt-12 pb-16 md:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <span className="w-fit rounded-[6px] bg-[var(--color-paper)] border border-[var(--color-mist)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--color-ink)]">
                Industry GEO Playbook · {industry.name}
              </span>
              <h1 className="font-flecha-display text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)]">
                {industry.headline}
              </h1>
              <p className="text-[18px] leading-[1.48] text-[var(--color-graphite)] max-w-[52ch]">
                {industry.summary}
              </p>
              <p className="text-[15px] leading-[1.55] text-[var(--color-graphite)] max-w-[54ch]">
                <strong className="font-semibold text-[var(--color-ink)]">
                  How buyers prompt:
                </strong>{" "}
                {industry.buyerBehavior}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                asChild
                className="h-11 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00]"
              >
                <Link href="/audit">
                  <span>Run {industry.name.split(" ")[0]} diagnostic</span>
                  <ArrowRight className="size-4 ml-1.5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 px-5 rounded-[12px] border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-ink)] font-semibold text-[14px] hover:bg-[var(--color-fog)]"
              >
                <Link href="/contact">Scope vertical program</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <ParallaxImageFrame
              src={industry.image}
              alt={industry.imageAlt}
              aspectClassName="w-full min-h-[340px] h-full"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Equal-Height Bottlenecks vs Representative Prompts */}
      <section className="bg-[var(--color-fog)] py-16 md:py-20 border-y border-[var(--color-mist)]/50">
        <div className="page-frame grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <div className="h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 md:p-8 flex flex-col gap-5">
            <h2 className="type-heading-sm text-[var(--color-ink)]">
              Recurring citation bottlenecks
            </h2>
            <ul className="flex-1 flex flex-col gap-3">
              {industry.primaryRisks.map((risk) => (
                <li
                  key={risk}
                  className="flex-1 rounded-[12px] bg-[var(--color-fog)] p-4 text-[14.5px] leading-[1.55] text-[var(--color-ink)] flex items-center"
                >
                  {risk}
                </li>
              ))}
            </ul>
          </div>

          <div className="h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 md:p-8 flex flex-col gap-5">
            <h2 className="type-heading-sm text-[var(--color-ink)]">
              Representative buyer prompts
            </h2>
            <ul className="flex-1 flex flex-col gap-3">
              {industry.samplePrompts.map((prompt) => (
                <li
                  key={prompt}
                  className="flex-1 rounded-[12px] bg-[var(--color-fog)] p-4 text-[14.5px] leading-[1.55] text-[var(--color-ink)] border-l-[3px] border-l-[var(--color-ember)] flex items-center"
                >
                  “{prompt}”
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Playbook Pillars + Sticky Right Schema & Blueprint Sidebar */}
      <section className="py-16 md:py-20 bg-[var(--color-paper)]">
        <div className="page-frame grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <h2 className="type-heading-lg text-[var(--color-ink)]">
              Vertical GEO execution architecture
            </h2>
            <div className="flex flex-col gap-4">
              {industry.geoPlaybook.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col gap-2"
                >
                  <span className="w-fit rounded-[6px] bg-[var(--color-fog)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--color-ink)] tabular-nums">
                    Pillar 0{idx + 1} of 0{industry.geoPlaybook.length}
                  </span>
                  <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[var(--color-graphite)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-5">
            <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 flex flex-col gap-4">
              <h2 className="text-[18px] font-semibold text-[var(--color-ink)]">
                Priority schema nodes
              </h2>
              <div className="flex flex-wrap gap-2">
                {industry.prioritySchemas.map((schema) => (
                  <span
                    key={schema}
                    className="rounded-[6px] border border-[var(--color-mist)] bg-[var(--color-paper)] px-3 py-1.5 text-[13px] text-[var(--color-ink)] font-semibold"
                  >
                    {schema}
                  </span>
                ))}
              </div>
            </div>

            {relatedBlueprint && (
              <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
                  Matching Architecture Blueprint
                </span>
                <h3 className="text-[18px] font-semibold leading-snug text-[var(--color-ink)]">
                  {relatedBlueprint.title}
                </h3>
                <Link
                  href={`/case-studies/${relatedBlueprint.slug}`}
                  className="inline-flex items-center gap-1 text-[14px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] w-fit pt-1"
                >
                  <span>Inspect full blueprint</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            )}

            <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 flex flex-col gap-3">
              <h3 className="text-[14px] font-semibold text-[var(--color-ink)]">
                Other verticals
              </h3>
              <ul className="flex flex-col gap-2">
                {industries
                  .filter((i) => i.slug !== industry.slug)
                  .map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/industries/${other.slug}`}
                        className="text-[14px] text-[var(--color-graphite)] hover:text-[var(--color-ember)] transition-colors"
                      >
                        {other.name}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
