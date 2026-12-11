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

export default function AuditPage() {
  return (
    <div className="pt-28 md:pt-36">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "AI Visibility Audit", path: "/audit" },
        ])}
      />

      <section className="page-frame pb-12 flex flex-col gap-5">
        <span className="text-[14px] font-medium text-[var(--accent-brand)]">
          Interactive Diagnostic · Fixed-Scope Audit ($3,500 · 3 Weeks)
        </span>
        <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.4rem,5.6vw,5rem)] text-[var(--ink)] max-w-[18ch]">
          Measure where models cite you and where they skip you
        </h1>
        <p className="text-[18px] md:text-[20px] leading-[1.55] text-[var(--muted-ink)] max-w-[58ch]">
          Use the live estimator below to diagnose your site’s technical and editorial GEO readiness instantly, or submit your domain for our three-week 250-prompt manual audit.
        </p>
      </section>

      <GeoReadinessCalculator />

      <section className="py-20 md:py-28 bg-[var(--bg)]">
        <div className="page-frame flex flex-col gap-10">
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-bold text-[var(--ink)]">
            What the 3-week manual audit delivers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AUDIT_DELIVERABLES.map((item, idx) => (
              <div key={item.title} className="bg-[var(--surface)] p-7 md:p-8 flex flex-col gap-2">
                <h3 className="font-display text-[21px] font-bold text-[var(--ink)]">
                  {idx + 1}. {item.title}
                </h3>
                <p className="text-[16px] leading-relaxed text-[var(--muted-ink)]">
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
