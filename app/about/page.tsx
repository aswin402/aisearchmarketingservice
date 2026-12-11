import type { Metadata } from "next";
import Link from "next/link";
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
    <div className="pt-28 md:pt-36 pb-24 md:pb-36">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      {/* Equal-Height Hero Split with AI Research Studio Photography */}
      <section className="page-frame pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 bg-[var(--surface)] p-7 md:p-10 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-5">
              <span className="text-[length:var(--step-small)] font-medium text-[var(--accent-brand)]">
                About the Practice · {siteConfig.domain}
              </span>
              <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.3rem,5vw,4.5rem)] text-[var(--ink)]">
                Built for how buyers actually retrieve answers
              </h1>
              <p className="text-[length:var(--step-lead)] leading-[1.45] text-[var(--ink)] max-w-[50ch]">
                AI Search Marketing Service is a specialist Generative Engine Optimization and Answer Engine Optimization consultancy operating across New York and London.
              </p>
              <p className="text-[length:var(--step-body)] leading-[1.65] text-[var(--ink)] max-w-[54ch]">
                We started the practice because traditional SEO agencies kept selling high-volume blog calendars while their clients quietly disappeared from ChatGPT Search, Perplexity, Claude, and Google AI Overviews. We combine technical search engineering, disciplined human editing, and multi-engine telemetry so brands earn verifiable citations that compound into real pipeline.
              </p>
            </div>
            <div className="pt-2">
              <Button
                asChild
                className="h-12 px-7 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium hover:bg-[var(--ink)] hover:text-[var(--bg)]"
              >
                <Link href="/contact">Speak with a Partner</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <ParallaxImageFrame
              src="/images/ai-case-enterprise.jpg"
              alt="Serene AI search research studio with forest-black compute towers and frosted jade glass panels"
              aspectClassName="w-full min-h-[380px] h-full"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Equal-Height Practice Leadership */}
      <section className="bg-[var(--surface)] py-20">
        <div className="page-frame flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-[length:var(--step-head)] font-bold text-[var(--ink)]">
              Practice leadership
            </h2>
            <p className="text-[length:var(--step-body)] text-[var(--ink)] max-w-[52ch]">
              Senior engineers and editors work directly on every audit and retainer, never handed off to junior account coordinators.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {team.map((member) => (
              <article
                key={member.slug}
                id={member.slug}
                className="h-full bg-[var(--bg)] p-7 md:p-8 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-3">
                  <span className="text-[14px] font-medium text-[var(--accent-brand)]">
                    {member.role}
                  </span>
                  <h3 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
                    {member.name}
                  </h3>
                  <p className="text-[length:var(--step-small)] leading-relaxed text-[var(--ink)]">
                    {member.credentials}
                  </p>
                  <p className="text-[length:var(--step-small)] leading-relaxed text-[var(--muted-ink)]">
                    {member.bio}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {member.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="bg-[var(--surface)] px-3 py-1.5 text-[13px] text-[var(--ink)]"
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
        className="py-20 bg-[var(--bg)] scroll-mt-24"
      >
        <div className="page-frame flex flex-col gap-10">
          <h2 className="font-display text-[length:var(--step-head)] font-bold text-[var(--ink)]">
            Editorial & technical standards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {STANDARDS.map((item) => (
              <div
                key={item.title}
                className="h-full bg-[var(--surface)] p-7 md:p-8 flex flex-col gap-3"
              >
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
      </section>
    </div>
  );
}
