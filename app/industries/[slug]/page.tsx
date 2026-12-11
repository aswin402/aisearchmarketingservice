import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    <div className="pt-28 md:pt-36 pb-24 md:pb-36">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ])}
      />

      {/* Equal-Height Hero Split */}
      <section className="page-frame pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 bg-[var(--surface)] p-7 md:p-10 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <span className="text-[length:var(--step-small)] font-medium text-[var(--accent-brand)]">
                Industry GEO Playbook · {industry.name}
              </span>
              <h1 className="font-display font-extrabold leading-[0.95] tracking-[-0.035em] text-[clamp(2.2rem,4.8vw,4.3rem)] text-[var(--ink)]">
                {industry.headline}
              </h1>
              <p className="text-[length:var(--step-lead)] leading-[1.45] text-[var(--ink)] max-w-[50ch]">
                {industry.summary}
              </p>
              <p className="text-[length:var(--step-body)] leading-relaxed text-[var(--ink)] max-w-[54ch]">
                <strong className="font-semibold text-[var(--accent-brand)]">
                  How buyers prompt:
                </strong>{" "}
                {industry.buyerBehavior}
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button
                asChild
                className="h-12 px-7 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium hover:bg-[var(--ink)] hover:text-[var(--bg)]"
              >
                <Link href="/audit">
                  Run {industry.name.split(" ")[0]} Diagnostic
                </Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="h-12 px-7 rounded-none bg-[var(--bg)] text-[var(--ink)] font-medium hover:bg-[var(--surface-raised)]"
              >
                <Link href="/contact">Scope Vertical Program</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <ParallaxImageFrame
              src={industry.image}
              alt={industry.imageAlt}
              aspectClassName="w-full min-h-[380px] h-full"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Equal-Height Bottlenecks vs Representative Prompts */}
      <section className="bg-[var(--surface)] py-20">
        <div className="page-frame grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="h-full bg-[var(--bg)] p-7 md:p-9 flex flex-col gap-5">
            <h2 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
              Recurring citation bottlenecks
            </h2>
            <ul className="flex-1 flex flex-col gap-3">
              {industry.primaryRisks.map((risk) => (
                <li
                  key={risk}
                  className="flex-1 bg-[var(--surface)] p-5 text-[length:var(--step-body)] leading-relaxed text-[var(--ink)] flex items-center"
                >
                  {risk}
                </li>
              ))}
            </ul>
          </div>

          <div className="h-full bg-[var(--bg)] p-7 md:p-9 flex flex-col gap-5">
            <h2 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
              Representative buyer prompts
            </h2>
            <ul className="flex-1 flex flex-col gap-3">
              {industry.samplePrompts.map((prompt) => (
                <li
                  key={prompt}
                  className="flex-1 bg-[var(--surface)] p-5 text-[length:var(--step-body)] leading-relaxed text-[var(--ink)] border-l-4 border-[var(--accent-brand)] flex items-center"
                >
                  “{prompt}”
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Playbook Pillars + Sticky Right Schema & Blueprint Sidebar */}
      <section className="py-20 bg-[var(--bg)]">
        <div className="page-frame grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="font-display text-[length:var(--step-head)] font-bold text-[var(--ink)]">
              Vertical GEO execution architecture
            </h2>
            <div className="flex flex-col gap-5">
              {industry.geoPlaybook.map((item, idx) => (
                <div
                  key={item.title}
                  className="bg-[var(--surface)] p-7 md:p-8 flex flex-col gap-2.5"
                >
                  <span className="text-[14px] font-semibold text-[var(--accent-brand)] tabular-nums">
                    Pillar {idx + 1} of {industry.geoPlaybook.length}
                  </span>
                  <h3 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="text-[length:var(--step-body)] leading-relaxed text-[var(--ink)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
            <div className="bg-[var(--surface)] p-7 flex flex-col gap-4">
              <h2 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
                Priority schema nodes
              </h2>
              <div className="flex flex-wrap gap-2">
                {industry.prioritySchemas.map((schema) => (
                  <span
                    key={schema}
                    className="bg-[var(--bg)] px-3.5 py-2 text-[14px] text-[var(--accent-brand)] font-medium"
                  >
                    {schema}
                  </span>
                ))}
              </div>
            </div>

            {relatedBlueprint && (
              <div className="bg-[var(--surface)] p-7 flex flex-col gap-3">
                <span className="text-[14px] text-[var(--accent-brand)]">
                  Matching Architecture Blueprint
                </span>
                <h3 className="font-display text-[length:var(--step-lead)] font-bold leading-snug text-[var(--ink)]">
                  {relatedBlueprint.title}
                </h3>
                <Link
                  href={`/case-studies/${relatedBlueprint.slug}`}
                  className="text-[length:var(--step-small)] font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent-brand)] hover:text-[var(--accent-brand)] w-fit pt-1"
                >
                  Inspect full blueprint
                </Link>
              </div>
            )}

            <div className="bg-[var(--surface)] p-7 flex flex-col gap-3">
              <h3 className="text-[length:var(--step-small)] font-semibold text-[var(--ink)]">
                Other verticals
              </h3>
              <ul className="flex flex-col gap-2">
                {industries
                  .filter((i) => i.slug !== industry.slug)
                  .map((other) => (
                    <li key={other.slug}>
                      <Link
                        href={`/industries/${other.slug}`}
                        className="text-[length:var(--step-small)] text-[var(--muted-ink)] hover:text-[var(--accent-brand)] transition-colors"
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
