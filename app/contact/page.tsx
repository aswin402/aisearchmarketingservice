import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact AI Search Marketing Service",
  description:
    "Schedule an AI Visibility Audit or discuss a Generative Engine Optimization retainer directly with our retrieval engineering and editorial partners.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-[var(--color-paper)] pt-12 pb-20 md:pt-16 md:pb-24">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="page-frame grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-5">
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
            <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
            Direct Partner Intake
          </span>
          <h1 className="font-flecha-display text-[clamp(2.3rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)]">
            Scope your AI search program
          </h1>
          <p className="text-[16px] leading-[1.55] text-[var(--color-graphite)] max-w-[46ch]">
            Every inquiry goes directly to our retrieval engineering and editorial partners. We inspect your crawler headers, schema graph, and sample buyer prompts before our first call.
          </p>

          <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 flex flex-col gap-4 mt-1">
            <div className="flex flex-col gap-0.5">
              <span className="text-[12px] font-medium text-[var(--color-pewter)]">
                Direct email
              </span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-[15.5px] font-semibold text-[var(--color-ink)] hover:text-[var(--color-ember)] transition-colors"
              >
                {siteConfig.email}
              </a>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[12px] font-medium text-[var(--color-pewter)]">
                Audit desk
              </span>
              <a
                href={`mailto:${siteConfig.auditEmail}`}
                className="text-[15.5px] font-semibold text-[var(--color-ink)] hover:text-[var(--color-ember)] transition-colors"
              >
                {siteConfig.auditEmail}
              </a>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[12px] font-medium text-[var(--color-pewter)]">
                Coverage
              </span>
              <p className="text-[14.5px] text-[var(--color-ink)]">
                {siteConfig.location}
              </p>
            </div>
          </div>

          <Link
            href="/audit"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] w-fit"
          >
            <span>Prefer to run the instant readiness diagnostic first?</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
