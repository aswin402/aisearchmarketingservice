import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/content";
import { getServiceBySlug } from "@/data/services";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ParallaxImageFrame } from "@/components/motion/ScrollPrimitives";
import { EditorialProse } from "@/components/content/EditorialProse";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/case-studies/${study.slug}` },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const relatedService = getServiceBySlug(study.serviceSlug);

  return (
    <article className="bg-[var(--color-paper)] pb-20 md:pb-24">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/case-studies" },
          { name: study.title, path: `/case-studies/${study.slug}` },
        ])}
      />

      <header className="page-frame pt-10 pb-10 md:pt-14 md:pb-12 flex flex-col gap-5">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[13px] text-[var(--color-pewter)]"
        >
          <Link href="/" className="hover:text-[var(--color-ink)]">
            Home
          </Link>
          <span>/</span>
          <Link href="/case-studies" className="hover:text-[var(--color-ink)]">
            Work
          </Link>
          <span>/</span>
          <span className="text-[var(--color-ink)] font-medium">
            {study.industry}
          </span>
        </nav>

        <span className="w-fit rounded-[6px] bg-[var(--color-fog)] border border-[var(--color-mist)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--color-ink)]">
          {study.scopeType} · {study.timeframe}
        </span>

        <h1 className="font-flecha-display text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)] max-w-[24ch]">
          {study.title}
        </h1>

        <p className="text-[18px] leading-[1.5] text-[var(--color-graphite)] max-w-[58ch]">
          {study.summary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3">
          {study.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-5 flex flex-col gap-1.5"
            >
              <span className="text-[28px] font-semibold tracking-[-0.03em] tabular-nums text-[var(--color-ink)] leading-none">
                {metric.value}
              </span>
              <span className="text-[14px] font-semibold text-[var(--color-ink)]">
                {metric.label}
              </span>
              <span className="text-[12.5px] text-[var(--color-graphite)] leading-snug">
                {metric.note}
              </span>
            </div>
          ))}
        </div>
      </header>

      <div className="page-frame pb-12">
        <ParallaxImageFrame
          src={study.coverImage}
          alt={study.coverAlt}
          aspectClassName="aspect-[16/9] max-h-[520px]"
          priority
          sizes="(max-width: 1200px) 100vw, 1200px"
        />
      </div>

      <div className="page-frame grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-5">
          <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 flex flex-col gap-3">
            <h2 className="text-[14px] font-semibold text-[var(--color-ink)]">
              Profile & scope
            </h2>
            <p className="text-[14px] text-[var(--color-graphite)] leading-[1.55]">
              {study.clientProfile}
            </p>
            <div className="flex flex-col gap-2 pt-2 text-[13.5px]">
              <Link
                href={`/industries/${study.industrySlug}`}
                className="inline-flex items-center gap-1 font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)]"
              >
                <span>Read {study.industry} Playbook</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
              {relatedService && (
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--color-ink)] hover:text-[var(--color-ember)]"
                >
                  <span>Primary capability: {relatedService.name}</span>
                  <ArrowUpRight className="size-3.5 text-[var(--color-ember)]" />
                </Link>
              )}
            </div>
          </div>

          <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col gap-3.5">
            <h2 className="text-[18px] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
              Deploy this architecture on your domain
            </h2>
            <p className="text-[14px] text-[var(--color-graphite)] leading-[1.5]">
              Start with a 3-week AI Visibility Audit tailored to your commercial prompts and technical stack.
            </p>
            <Button
              asChild
              className="w-full h-11 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00]"
            >
              <Link href="/audit">
                <span>Start diagnostic</span>
                <ArrowRight className="size-4 ml-1.5" />
              </Link>
            </Button>
          </div>
        </aside>

        <div className="lg:col-span-8">
          <EditorialProse html={study.html} />
        </div>
      </div>
    </article>
  );
}
