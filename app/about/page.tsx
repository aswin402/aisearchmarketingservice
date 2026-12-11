import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { authors } from "@/data/authors";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ParallaxImageFrame } from "@/components/motion/ScrollPrimitives";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About AI Search Marketing Service & Editorial Standards",
  description:
    "Meet the retrieval engineers, technical editors, and telemetry analysts behind AI Search Marketing Service and review our strict zero-slop publication standards.",
  alternates: { canonical: "/about" },
};

const STANDARDS = [
  {
    title: "Human-researched prose, zero automated spam",
    detail:
      "Every guide, comparison, and client deliverable is interviewed with subject-matter experts, fact-checked against primary documentation, and stripped of inflated AI phrasing.",
  },
  {
    title: "No fabricated proof or invented logos",
    detail:
      "We do not publish fake customer star ratings, unverifiable percentage headlines, or stock testimonials. Architecture blueprints on this site are explicitly labeled as representative frameworks.",
  },
  {
    title: "Schema strictly matches visible prose",
    detail:
      "Every JSON-LD node (Article, Person, Service, FAQPage, and DefinedTermSet) is generated straight from the same source files that render the visible page.",
  },
  {
    title: "Open crawler transparency",
    detail:
      "We maintain public /robots.txt, /sitemap.xml, and /llms.txt endpoints and advise clients on separating search retrieval bots cleanly from model training policies.",
  },
];

export default function AboutPage() {
  const team = Object.values(authors);

  return (
    <div className="bg-[var(--color-paper)]">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      {/* Equal-Height Hero Split */}
      <section className="page-frame pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
                <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
                About the Practice · {siteConfig.domain}
              </span>
              <h1 className="font-flecha-display text-[clamp(2.3rem,4.5vw,3.8rem)] leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)]">
                Built for how buyers actually retrieve answers
              </h1>
              <p className="text-[18px] leading-[1.48] text-[var(--color-ink)] max-w-[50ch]">
                AI Search Marketing Service is a specialist Generative Engine Optimization and Answer Engine Optimization consultancy operating across New York and London.
              </p>
              <p className="text-[15.5px] leading-[1.6] text-[var(--color-graphite)] max-w-[54ch]">
                We started the practice because traditional SEO agencies kept selling high-volume blog calendars while their clients quietly disappeared from ChatGPT Search, Perplexity, Claude, and Google AI Overviews. We combine technical search engineering, disciplined human editing, and multi-engine telemetry so brands earn verifiable citations that compound into real pipeline.
              </p>
            </div>
            <div className="pt-2">
              <Button
                asChild
                className="h-11 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00]"
              >
                <Link href="/contact">
                  <span>Speak with a partner</span>
                  <ArrowRight className="size-4 ml-1.5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <ParallaxImageFrame
              src="/images/ai-case-enterprise.jpg"
              alt="Stepped white concrete and frosted clear glass architectural miniature with a single vivid orange optical light line"
              aspectClassName="w-full min-h-[340px] h-full"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Equal-Height Practice Leadership */}
      <section className="bg-[var(--color-fog)] py-16 md:py-20 border-y border-[var(--color-mist)]/50">
        <div className="page-frame flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Partners & Engineers
            </span>
            <h2 className="type-heading-lg text-[var(--color-ink)]">
              Practice leadership
            </h2>
            <p className="text-[16px] text-[var(--color-graphite)] max-w-[54ch]">
              Senior engineers and editors work directly on every audit and retainer, never handed off to junior account coordinators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {team.map((member) => (
              <article
                key={member.slug}
                id={member.slug}
                className="h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 md:p-7 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-3">
                  <span className="w-fit rounded-[6px] bg-[var(--color-fog)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--color-ink)]">
                    {member.role}
                  </span>
                  <h3 className="text-[20px] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                    {member.name}
                  </h3>
                  <p className="text-[14px] leading-[1.5] text-[var(--color-ink)] font-medium">
                    {member.credentials}
                  </p>
                  <p className="text-[14px] leading-[1.55] text-[var(--color-graphite)]">
                    {member.bio}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {member.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-[6px] border border-[var(--color-mist)] bg-[var(--color-fog)] px-2.5 py-1 text-[12px] font-medium text-[var(--color-ink)]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Equal-Height Editorial Standards */}
      <section
        id="editorial-standards"
        className="py-16 md:py-20 bg-[var(--color-paper)] scroll-mt-24"
      >
        <div className="page-frame flex flex-col gap-8">
          <h2 className="type-heading-lg text-[var(--color-ink)]">
            Editorial & technical standards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {STANDARDS.map((item) => (
              <div
                key={item.title}
                className="h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-7 flex flex-col gap-2.5"
              >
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
