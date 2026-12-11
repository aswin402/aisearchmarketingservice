import type { Metadata } from "next";
import { glossaryTerms } from "@/data/glossary";
import { buildBreadcrumbSchema, buildGlossarySchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { GlossaryBrowser } from "@/components/glossary/GlossaryBrowser";

export const metadata: Metadata = {
  title: "AI Search, GEO & AEO Technical Glossary",
  description:
    "Clear, extractable definitions for Generative Engine Optimization (GEO), Answer Engine Optimization (AEO), Share of Model, Citation Leakage, llms.txt, RAG, and entity disambiguation.",
  alternates: { canonical: "/glossary" },
};

export default function GlossaryPage() {
  return (
    <div className="bg-[var(--color-paper)] pt-12 pb-20 md:pt-16 md:pb-24">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Glossary", path: "/glossary" },
          ]),
          buildGlossarySchema(glossaryTerms),
        ]}
      />

      <section className="page-frame flex flex-col gap-10">
        <div className="flex flex-col gap-3.5 max-w-[54rem]">
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
            <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
            Technical Reference Dictionary
          </span>
          <h1 className="font-flecha-display text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.05] tracking-[-0.03em] text-[var(--color-ink)]">
            AI search glossary
          </h1>
          <p className="text-[18px] leading-[1.5] text-[var(--color-graphite)] max-w-[58ch]">
            Plain-language technical definitions for the retrieval mechanics, crawler controls, and measurement concepts behind Generative Engine Optimization.
          </p>
        </div>

        <GlossaryBrowser terms={glossaryTerms} />
      </section>
    </div>
  );
}
