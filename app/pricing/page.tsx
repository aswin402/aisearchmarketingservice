import type { Metadata } from "next";
import Link from "next/link";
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
    <div className="pt-28 md:pt-36">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
          buildFaqSchema(homepageData.faq.items),
        ]}
      />

      <section className="page-frame pb-16 flex flex-col gap-5">
        <span className="text-[14px] font-medium text-[var(--accent-brand)]">
          Transparent Scope · No Long-Term Lock-In
        </span>
        <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.5rem,6vw,5.2rem)] text-[var(--ink)] max-w-[16ch]">
          Clear scope and published pricing
        </h1>
        <p className="text-[18px] md:text-[20px] leading-[1.55] text-[var(--muted-ink)] max-w-[56ch]">
          Start with a standalone 3-week AI Visibility Audit or move straight into a quarter-to-quarter GEO program. Every deliverable ships directly into your repositories and analytics.
        </p>
      </section>

      {/* Three Transparent Engagement Tiers */}
      <section className="bg-[var(--surface)] py-20">
        <div className="page-frame grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {pricingData.tiers.map((tier) => (
            <div
              key={tier.id}
              className={cn(
                "p-8 md:p-9 flex flex-col justify-between gap-8",
                tier.highlighted
                  ? "bg-[var(--field-bone)] text-[var(--field-bone-ink)]"
                  : "bg-[var(--bg)] text-[var(--ink)]"
              )}
            >
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <span
                    className={cn(
                      "text-[13px] font-medium",
                      tier.highlighted
                        ? "text-[var(--field-bone-muted)]"
                        : "text-[var(--accent-brand)]"
                    )}
                  >
                    {tier.cadence}
                  </span>
                  <h2 className="font-display text-[26px] font-bold">
                    {tier.name}
                  </h2>
                </div>

                <p className="font-display text-[48px] font-extrabold leading-none tabular-nums">
                  {tier.price}
                </p>

                <p
                  className={cn(
                    "text-[16px] leading-relaxed",
                    tier.highlighted
                      ? "text-[var(--field-bone-ink)]/85"
                      : "text-[var(--muted-ink)]"
                  )}
                >
                  {tier.summary}
                </p>

                <p
                  className={cn(
                    "text-[14px] leading-snug p-4",
                    tier.highlighted
                      ? "bg-[var(--field-bone-surface)] text-[var(--field-bone-ink)]"
                      : "bg-[var(--surface)] text-[var(--ink)]"
                  )}
                >
                  <strong className="font-semibold">Best for:</strong>{" "}
                  {tier.bestFor}
                </p>

                <ul className="flex flex-col gap-3 text-[15px] leading-snug pt-2">
                  {tier.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-2 size-1.5 shrink-0",
                          tier.highlighted
                            ? "bg-[var(--field-bone-ink)]"
                            : "bg-[var(--accent-brand)]"
                        )}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                asChild
                className={cn(
                  "w-full h-12 rounded-none font-medium text-[15px]",
                  tier.highlighted
                    ? "bg-[var(--field-bone-ink)] text-[var(--field-bone)] hover:bg-[#24322d]"
                    : "bg-[var(--accent-brand)] text-[var(--accent-ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                )}
              >
                <Link href={tier.ctaHref}>{tier.ctaLabel}</Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Semantic HTML Capability Comparison Table */}
      <section className="py-20 bg-[var(--bg)]">
        <div className="page-frame flex flex-col gap-8">
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold text-[var(--ink)]">
            Scope comparison matrix
          </h2>

          <div className="overflow-x-auto bg-[var(--surface)]">
            <table className="w-full text-left border-collapse tabular-nums">
              <thead>
                <tr className="bg-[var(--surface-raised)]">
                  <th className="p-5 text-[15px] font-semibold text-[var(--ink)]">
                    Workstream
                  </th>
                  <th className="p-5 text-[15px] font-semibold text-[var(--ink)]">
                    AI Visibility Audit ($3,500)
                  </th>
                  <th className="p-5 text-[15px] font-semibold text-[var(--accent-brand)]">
                    Growth GEO ($6,500/mo)
                  </th>
                  <th className="p-5 text-[15px] font-semibold text-[var(--ink)]">
                    Enterprise ($14,000/mo)
                  </th>
                </tr>
              </thead>
              <tbody>
                {pricingData.comparisonMatrix.map((row) => (
                  <tr
                    key={row.feature}
                    className="odd:bg-[var(--surface)] even:bg-[var(--bg)]"
                  >
                    <th className="p-5 text-[15px] font-medium text-[var(--ink)]">
                      {row.feature}
                    </th>
                    <td className="p-5 text-[15px] text-[var(--muted-ink)]">
                      {row.audit}
                    </td>
                    <td className="p-5 text-[15px] text-[var(--ink)]">
                      {row.growth}
                    </td>
                    <td className="p-5 text-[15px] text-[var(--muted-ink)]">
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
