import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { pricingData } from "@/data/pricing";
import { homepageData } from "@/data/homepage";
import { buildBreadcrumbSchema, buildFaqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { EditorialFaq } from "@/components/home/EditorialFaq";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "GEO & AI Search Marketing Pricing",
  description:
    "Transparent pricing for AI Search Marketing Service: $3,500 3-week AI Visibility Audit, $6,500/mo Growth GEO Retainer, and $14,000/mo Enterprise Citation Programs.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <div className="bg-[var(--color-paper)]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
          buildFaqSchema(homepageData.faq.items),
        ]}
      />

      <section className="page-frame pt-12 pb-12 md:pt-16 md:pb-14 flex flex-col gap-4">
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
          <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
          Transparent Scope · No Long-Term Lock-In
        </span>
        <h1 className="font-flecha-display text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.05] tracking-[-0.03em] text-[var(--color-ink)] max-w-[18ch]">
          Clear scope and published pricing
        </h1>
        <p className="text-[18px] leading-[1.5] text-[var(--color-graphite)] max-w-[58ch]">
          Start with a standalone 3-week AI Visibility Audit or move straight into a quarter-to-quarter GEO program. Every deliverable ships directly into your repositories and analytics.
        </p>
      </section>

      {/* Three Transparent Engagement Tiers */}
      <section className="bg-[var(--color-fog)] py-16 md:py-20 border-y border-[var(--color-mist)]/50">
        <div className="page-frame grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricingData.tiers.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                "rounded-[12px] border p-6 md:p-8 flex flex-col justify-between gap-7 bg-[var(--color-paper)]",
                tier.highlighted
                  ? "border-[var(--color-ink)]"
                  : "border-[var(--color-mist)]"
              )}
            >
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-[12px] font-medium text-[var(--color-pewter)]">
                      {tier.cadence}
                    </span>
                    <h2 className="text-[22px] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                      {tier.name}
                    </h2>
                  </div>
                  {tier.highlighted && (
                    <span className="rounded-[6px] bg-[var(--color-ink)] text-[var(--color-paper)] px-2.5 py-0.5 text-[11px] font-semibold">
                      Recommended
                    </span>
                  )}
                </div>

                <p className="text-[42px] font-semibold tracking-[-0.03em] leading-none tabular-nums text-[var(--color-ink)]">
                  {tier.price}
                </p>

                <p className="text-[15px] leading-[1.55] text-[var(--color-graphite)]">
                  {tier.summary}
                </p>

                <p className="rounded-[12px] bg-[var(--color-fog)] p-4 text-[13.5px] leading-[1.45] text-[var(--color-ink)]">
                  <strong className="font-semibold">Best for:</strong>{" "}
                  {tier.bestFor}
                </p>

                <ul className="flex flex-col gap-2.5 text-[14px] leading-snug text-[var(--color-ink)] pt-1">
                  {tier.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="size-4 shrink-0 mt-0.5 text-[var(--color-ember)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                asChild
                variant={tier.highlighted ? "default" : "outline"}
                className={cn(
                  "w-full h-11 rounded-[12px] font-semibold text-[14px]",
                  tier.highlighted
                    ? "bg-[var(--color-ember)] text-[var(--color-paper)] hover:bg-[#e04f00] border-0"
                    : "border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-ink)] hover:bg-[var(--color-fog)]"
                )}
              >
                <Link href={tier.ctaHref}>
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="size-4 ml-1.5" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Semantic HTML Capability Comparison Table */}
      <section className="py-16 md:py-20 bg-[var(--color-paper)]">
        <div className="page-frame flex flex-col gap-8">
          <h2 className="type-heading-lg text-[var(--color-ink)]">
            Scope comparison matrix
          </h2>

          <div className="overflow-x-auto rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)]">
            <table className="w-full text-left border-collapse tabular-nums">
              <thead>
                <tr className="bg-[var(--color-fog)] border-b border-[var(--color-mist)]">
                  <th className="p-4 md:p-5 text-[14px] font-semibold text-[var(--color-ink)]">
                    Workstream
                  </th>
                  <th className="p-4 md:p-5 text-[14px] font-semibold text-[var(--color-ink)]">
                    AI Visibility Audit ($3,500)
                  </th>
                  <th className="p-4 md:p-5 text-[14px] font-semibold text-[var(--color-ember)]">
                    Growth GEO ($6,500/mo)
                  </th>
                  <th className="p-4 md:p-5 text-[14px] font-semibold text-[var(--color-ink)]">
                    Enterprise ($14,000/mo)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-fog)]">
                {pricingData.comparisonMatrix.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-[var(--color-fog)]/50 transition-colors"
                  >
                    <th className="p-4 md:p-5 text-[14px] font-semibold text-[var(--color-ink)]">
                      {row.feature}
                    </th>
                    <td className="p-4 md:p-5 text-[14px] text-[var(--color-graphite)]">
                      {row.audit}
                    </td>
                    <td className="p-4 md:p-5 text-[14px] font-medium text-[var(--color-ink)]">
                      {row.growth}
                    </td>
                    <td className="p-4 md:p-5 text-[14px] text-[var(--color-graphite)]">
                      {row.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <EditorialFaq
        heading="Engagement questions"
        items={homepageData.faq.items}
        surface="surface"
      />
    </div>
  );
}
