import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { comparisons, getComparisonBySlug } from "@/data/comparisons";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { EditorialFaq } from "@/components/home/EditorialFaq";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return comparisons.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getComparisonBySlug(slug);
  if (!guide) return {};
  return {
    title: `${guide.title}: Side-by-Side Breakdown`,
    description: guide.summary,
    alternates: { canonical: `/compare/${guide.slug}` },
  };
}

export default async function ComparisonGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getComparisonBySlug(slug);
  if (!guide) notFound();

  return (
    <div className="bg-[var(--color-paper)]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Comparisons", path: `/compare/${guide.slug}` },
          ]),
          ...(guide.faq.length > 0 ? [buildFaqSchema(guide.faq)!] : []),
        ]}
      />

      <section className="page-frame pt-12 pb-12 md:pt-16 md:pb-14 flex flex-col gap-5">
        <span className="w-fit rounded-[6px] bg-[var(--color-fog)] border border-[var(--color-mist)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--color-ink)] tabular-nums">
          Comparison Guide · Updated {guide.updatedAt}
        </span>
        <h1 className="font-flecha-display text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)] max-w-[20ch]">
          {guide.title}
        </h1>
        <p className="text-[18px] leading-[1.5] text-[var(--color-graphite)] max-w-[60ch]">
          {guide.summary}
        </p>

        <div className="rounded-[12px] border border-[var(--color-mist)] border-l-[3px] border-l-[var(--color-ember)] bg-[var(--color-fog)] p-6 max-w-[68ch] flex flex-col gap-2">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[var(--color-ink)]">
            Direct answer (TL;DR)
          </h2>
          <p className="text-[16px] leading-[1.6] text-[var(--color-ink)]">
            {guide.tldr}
          </p>
        </div>
      </section>

      {/* Semantic HTML Comparison Table */}
      <section className="bg-[var(--color-fog)] py-16 md:py-20 border-y border-[var(--color-mist)]/50">
        <div className="page-frame flex flex-col gap-6">
          <h2 className="type-heading-lg text-[var(--color-ink)]">
            Side-by-side comparison matrix
          </h2>

          <div className="overflow-x-auto rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--color-fog)] border-b border-[var(--color-mist)]">
                  <th className="p-4 md:p-5 text-[14px] font-semibold text-[var(--color-ink)] w-[22%]">
                    Dimension
                  </th>
                  <th className="p-4 md:p-5 text-[14px] font-semibold text-[var(--color-ember)] w-[39%]">
                    {guide.leftLabel}
                  </th>
                  <th className="p-4 md:p-5 text-[14px] font-semibold text-[var(--color-ink)] w-[39%]">
                    {guide.rightLabel}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-fog)]">
                {guide.rows.map((row) => (
                  <tr
                    key={row.dimension}
                    className="hover:bg-[var(--color-fog)]/50 transition-colors"
                  >
                    <th className="p-4 md:p-5 text-[14px] font-semibold text-[var(--color-ink)] align-top">
                      {row.dimension}
                    </th>
                    <td className="p-4 md:p-5 text-[14.5px] leading-[1.55] text-[var(--color-ink)] align-top">
                      {row.left}
                    </td>
                    <td className="p-4 md:p-5 text-[14.5px] leading-[1.55] text-[var(--color-graphite)] align-top">
                      {row.right}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* When to prioritize each + Integration */}
      <section className="py-16 md:py-20 bg-[var(--color-paper)]">
        <div className="page-frame flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-8 flex flex-col gap-4">
              <h2 className="type-heading-sm text-[var(--color-ink)]">
                Prioritize {guide.leftLabel} when
              </h2>
              <ul className="flex flex-col gap-2.5 text-[14.5px] leading-[1.55] text-[var(--color-ink)]">
                {guide.whenToChooseLeft.map((item) => (
                  <li
                    key={item}
                    className="rounded-[12px] border border-[var(--color-mist)]/70 bg-[var(--color-paper)] p-4"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-8 flex flex-col gap-4">
              <h2 className="type-heading-sm text-[var(--color-ink)]">
                Prioritize {guide.rightLabel} when
              </h2>
              <ul className="flex flex-col gap-2.5 text-[14.5px] leading-[1.55] text-[var(--color-ink)]">
                {guide.whenToChooseRight.map((item) => (
                  <li
                    key={item}
                    className="rounded-[12px] border border-[var(--color-mist)]/70 bg-[var(--color-paper)] p-4"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 flex flex-col gap-2.5">
              <h2 className="type-heading-sm text-[var(--color-ink)]">
                How they work together
              </h2>
              <p className="text-[15.5px] leading-[1.6] text-[var(--color-graphite)] max-w-[60ch]">
                {guide.howTheyWorkTogether}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Button
                asChild
                className="h-11 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00]"
              >
                <Link href="/audit">
                  <span>Test your readiness</span>
                  <ArrowRight className="size-4 ml-1.5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-[14px]">
            <span className="text-[var(--color-pewter)]">More comparisons:</span>
            {comparisons
              .filter((c) => c.slug !== guide.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  href={`/compare/${other.slug}`}
                  className="font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] transition-colors"
                >
                  {other.title}
                </Link>
              ))}
          </div>
        </div>
      </section>

      {guide.faq.length > 0 && (
        <EditorialFaq
          heading="Comparison questions"
          items={guide.faq}
          surface="surface"
        />
      )}
    </div>
  );
}
