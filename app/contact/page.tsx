import type { Metadata } from "next";
import Link from "next/link";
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
    <div className="pt-28 md:pt-36 pb-24 md:pb-36">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="page-frame grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-6">
          <span className="text-[14px] font-medium text-[var(--accent-brand)]">
            Direct Partner Intake
          </span>
          <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.4rem,5.4vw,4.6rem)] text-[var(--ink)]">
            Scope your AI search program
          </h1>
          <p className="text-[17px] leading-[1.6] text-[var(--muted-ink)] max-w-[44ch]">
            Every inquiry goes directly to our retrieval engineering and editorial partners. We inspect your crawler headers, schema graph, and sample buyer prompts before our first call.
          </p>

          <div className="bg-[var(--surface)] p-7 flex flex-col gap-4 mt-2">
            <div className="flex flex-col gap-1">
              <span className="text-[13px] text-[var(--muted-ink)]">Direct email</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-[17px] font-medium text-[var(--ink)] hover:text-[var(--accent-brand)] transition-colors"
              >
                {siteConfig.email}
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[13px] text-[var(--muted-ink)]">Audit desk</span>
              <a
                href={`mailto:${siteConfig.auditEmail}`}
                className="text-[17px] font-medium text-[var(--ink)] hover:text-[var(--accent-brand)] transition-colors"
              >
                {siteConfig.auditEmail}
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[13px] text-[var(--muted-ink)]">Coverage</span>
              <p className="text-[15px] text-[var(--ink)]">{siteConfig.location}</p>
            </div>
          </div>

          <Link
            href="/audit"
            className="text-[15px] font-medium text-[var(--accent-brand)] underline underline-offset-4 hover:text-[var(--ink)] w-fit"
          >
            Prefer to run the instant readiness estimator first?
          </Link>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
