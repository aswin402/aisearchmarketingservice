import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    <div className="pt-28 md:pt-36">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Comparisons", path: `/compare/${guide.slug}` },
          ]),
          ...(guide.faq.length > 0 ? [buildFaqSchema(guide.faq)!] : []),
        ]}
      />

      <section className="page-frame pb-14 flex flex-col gap-6">
        <span className="text-[14px] text-[var(--accent-brand)] tabular-nums">
          Comparison Guide · Updated {guide.updatedAt}
        </span>
        <h1 className="font-display font-extrabold leading-[0.95] tracking-[-0.035em] text-[clamp(2.3rem,5.4vw,4.8rem)] text-[var(--ink)] max-w-[20ch]">
          {guide.title}
        </h1>
        <p className="text-[19px] leading-[1.55] text-[var(--muted-ink)] max-w-[58ch]">
          {guide.summary}
        </p>

        <div className="bg-[var(--surface)] border-l-4 border-[var(--accent-brand)] p-6 md:p-8 max-w-[68ch] flex flex-col gap-2">
          <h2 className="text-[15px] font-semibold text-[var(--accent-brand)]">
            Direct answer (TL;DR)
          </h2>
          <p className="text-[17px] leading-[1.6] text-[var(--ink)]">
            {guide.tldr}
          </p>
        </div>
      </section>

      {/* Semantic HTML Comparison Table */}
      <section className="bg-[var(--surface)] py-20">
        <div className="page-frame flex flex-col gap-8">
          <h2 className="font-display text-[clamp(1.7rem,3vw,2.5rem)] font-bold text-[var(--ink)]">
            Side-by-side comparison matrix
          </h2>

          <div className="overflow-x-auto bg-[var(--bg)]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--surface-raised)]">
                  <th className="p-5 text-[15px] font-semibold text-[var(--ink)] w-[22%]">
                    Dimension
                  </th>
                  <th className="p-5 text-[15px] font-semibold text-[var(--accent-brand)] w-[39%]">
                    {guide.leftLabel}
                  </th>
                  <th className="p-5 text-[15px] font-semibold text-[var(--ink)] w-[39%]">
                    {guide.rightLabel}
                  </th>
                </tr>
              </thead>
              <tbody>
                {guide.rows.map((row) => (
                  <tr
                    key={row.dimension}
                    className="odd:bg-[var(--bg)] even:bg-[var(--surface)]"
                  >
                    <th className="p-5 text-[15px] font-medium text-[var(--ink)] align-top">
                      {row.dimension}
                    </th>
                    <td className="p-5 text-[15px] leading-relaxed text-[var(--ink)] align-top">
                      {row.left}
                    </td>
                    <td className="p-5 text-[15px] leading-relaxed text-[var(--muted-ink)] align-top">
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
      <section className="py-20 bg-[var(--bg)]">
        <div className="page-frame flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <div className="h-full bg-[var(--surface)] p-8 flex flex-col gap-4">
              <h2 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--accent-brand)]">
                Prioritize {guide.leftLabel} when
              </h2>
              <ul className="flex flex-col gap-3 text-[length:var(--step-body)] leading-relaxed text-[var(--ink)]">
                {guide.whenToChooseLeft.map((item) => (
                  <li key={item} className="bg-[var(--bg)] p-4">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="h-full bg-[var(--surface)] p-8 flex flex-col gap-4">
              <h2 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
                Prioritize {guide.rightLabel} when
              </h2>
              <ul className="flex flex-col gap-3 text-[length:var(--step-body)] leading-relaxed text-[var(--ink)]">
                {guide.whenToChooseRight.map((item) => (
                  <li key={item} className="bg-[var(--bg)] p-4">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-[var(--surface)] p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <h2 className="font-display text-[24px] font-bold text-[var(--ink)]">
                How they work together
              </h2>
              <p className="text-[17px] leading-[1.6] text-[var(--ink)] max-w-[60ch]">
                {guide.howTheyWorkTogether}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Button
                asChild
                className="h-12 px-7 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium hover:bg-[var(--ink)] hover:text-[var(--bg)]"
              >
                <Link href="/audit">Test Your Current Readiness</Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-4">
            <span className="text-[15px] text-[var(--muted-ink)]">
              More comparisons:
            </span>
            {comparisons
              .filter((c) => c.slug !== guide.slug)
              .map((other) => (
                <Link
                  key={other.slug}
                  href={`/compare/${other.slug}`}
                  className="text-[15px] font-medium text-[var(--accent-brand)] underline underline-offset-4 hover:text-[var(--ink)]"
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
