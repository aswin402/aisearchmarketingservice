import type { Metadata } from "next";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { GeoReadinessCalculator } from "@/components/audit/GeoReadinessCalculator";

export const metadata: Metadata = {
  title: "Free AI Search Citation Readiness Diagnostic & 250-Prompt Audit",
  description:
    "Estimate your domain's Generative Engine Optimization readiness across ChatGPT Search, Perplexity, Google AI Overviews, Claude, and Gemini, and request a full 250-prompt live audit.",
  alternates: { canonical: "/audit" },
};

const AUDIT_DELIVERABLES = [
  {
    title: "250-Prompt Live Engine Baseline",
    detail:
      "Multi-run stateless sampling across ChatGPT Search, Perplexity, Google AI Overviews, Claude, and Gemini measuring Share of Model and sentiment accuracy.",
  },
  {
    title: "Citation Leakage & Source Map",
    detail:
      "Exact list of URLs engines fetch behind the scenes versus the domains they explicitly link, plus the top 50 third-party domains shaping your niche.",
  },
  {
    title: "Technical Crawler & @graph Schema Spec",
    detail:
      "Raw HTML parity check, robots.txt and WAF log review for OAI-SearchBot and PerplexityBot, dynamic llms.txt spec, and exact JSON-LD blueprints.",
  },
  {
    title: "Prioritized 90-Day Engineering & Editorial Plan",
    detail:
      "Page-level rewrite briefs for your top 20 commercial URLs sequenced by effort and commercial pipeline impact.",
  },
];

export default async function AuditPage({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string }>;
}) {
  const { domain } = await searchParams;

  return (
    <div className="bg-[var(--color-paper)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "AI Visibility Audit", path: "/audit" },
        ])}
      />

      <section className="page-frame pt-12 pb-10 md:pt-16 md:pb-12 flex flex-col gap-4">
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
          <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
          Interactive Diagnostic · Fixed-Scope Audit ($3,500 · 3 Weeks)
        </span>
        <h1 className="font-flecha-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)] max-w-[18ch]">
          Measure where models cite you and where they skip you.
        </h1>
        <p className="text-[18px] leading-[1.5] text-[var(--color-graphite)] max-w-[60ch]">
          Use the live workbench below to model your site’s technical and editorial GEO readiness instantly, or submit your domain for our three-week 250-prompt manual audit.
        </p>
      </section>

      <GeoReadinessCalculator initialDomain={domain} />

      <section className="py-16 md:py-20 bg-[var(--color-paper)]">
        <div className="page-frame flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Audit Deliverables
            </span>
            <h2 className="type-heading-lg text-[var(--color-ink)]">
              What the 3-week manual audit delivers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {AUDIT_DELIVERABLES.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-7 flex flex-col gap-2.5"
              >
                <span className="w-fit rounded-[6px] bg-[var(--color-paper)] border border-[var(--color-mist)] px-2.5 py-0.5 text-[12px] font-semibold tabular-nums text-[var(--color-ink)]">
                  Deliverable 0{idx + 1}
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
      </section>
    </div>
  );
}
