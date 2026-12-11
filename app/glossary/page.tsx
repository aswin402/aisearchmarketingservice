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
    <div className="pt-28 md:pt-36 pb-24 md:pb-36">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Glossary", path: "/glossary" },
          ]),
          buildGlossarySchema(glossaryTerms),
        ]}
      />

      <section className="page-frame flex flex-col gap-12">
        <div className="flex flex-col gap-5 max-w-[54rem]">
          <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.5rem,6vw,5.2rem)] text-[var(--ink)]">
            AI search glossary
          </h1>
          <p className="text-[18px] md:text-[20px] leading-[1.55] text-[var(--muted-ink)] max-w-[56ch]">
            Plain-language technical definitions for the retrieval mechanics, crawler controls, and measurement concepts behind Generative Engine Optimization.
          </p>
        </div>

        <GlossaryBrowser terms={glossaryTerms} />
      </section>
    </div>
  );
}
