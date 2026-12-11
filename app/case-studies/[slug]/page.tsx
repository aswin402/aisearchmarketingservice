import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    <article className="pt-28 md:pt-36 pb-24 md:pb-36">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/case-studies" },
          { name: study.title, path: `/case-studies/${study.slug}` },
        ])}
      />

      <header className="page-frame pb-12 flex flex-col gap-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] text-[var(--muted-ink)]">
          <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
          <span>/</span>
          <Link href="/case-studies" className="hover:text-[var(--ink)]">Work</Link>
          <span>/</span>
          <span className="text-[var(--ink)]">{study.industry}</span>
        </nav>

        <span className="text-[14px] font-medium text-[var(--accent-brand)]">
          {study.scopeType} · {study.timeframe}
        </span>

        <h1 className="font-display font-extrabold leading-[0.96] tracking-[-0.03em] text-[clamp(2.1rem,4.6vw,4rem)] text-[var(--ink)] max-w-[24ch]">
          {study.title}
        </h1>

        <p className="text-[19px] leading-[1.55] text-[var(--muted-ink)] max-w-[56ch]">
          {study.summary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          {study.metrics.map((metric) => (
            <div key={metric.label} className="bg-[var(--surface)] p-6 flex flex-col gap-1.5">
              <span className="font-display text-[30px] font-bold tabular-nums text-[var(--accent-brand)] leading-none">
                {metric.value}
              </span>
              <span className="text-[15px] font-medium text-[var(--ink)]">
                {metric.label}
              </span>
              <span className="text-[13px] text-[var(--muted-ink)] leading-snug">
                {metric.note}
              </span>
            </div>
          ))}
        </div>
      </header>

      <div className="page-frame pb-14">
        <ParallaxImageFrame
          src={study.coverImage}
          alt={study.coverAlt}
          aspectClassName="aspect-[16/9] max-h-[560px]"
          priority
          sizes="100vw"
        />
      </div>

      <div className="page-frame grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-6">
          <div className="bg-[var(--surface)] p-6 flex flex-col gap-3">
            <h2 className="text-[15px] font-semibold text-[var(--ink)]">
              Profile & Scope
            </h2>
            <p className="text-[14px] text-[var(--muted-ink)]">
              {study.clientProfile}
            </p>
            <div className="flex flex-col gap-2 pt-2 text-[14px]">
              <Link
                href={`/industries/${study.industrySlug}`}
                className="text-[var(--accent-brand)] underline underline-offset-4 hover:text-[var(--ink)]"
              >
                Read {study.industry} Playbook
              </Link>
              {relatedService && (
                <Link
                  href={`/services/${relatedService.slug}`}
                  className="text-[var(--accent-brand)] underline underline-offset-4 hover:text-[var(--ink)]"
                >
                  Primary capability: {relatedService.name}
                </Link>
              )}
            </div>
          </div>

          <div className="bg-[var(--surface)] p-6 flex flex-col gap-4">
            <h2 className="font-display text-[20px] font-bold text-[var(--ink)]">
              Deploy this architecture on your domain
            </h2>
            <p className="text-[14px] text-[var(--muted-ink)] leading-relaxed">
              Start with a 3-week AI Visibility Audit tailored to your commercial prompts and technical stack.
            </p>
            <Button
              asChild
              className="w-full h-11 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium hover:bg-[var(--ink)] hover:text-[var(--bg)]"
            >
              <Link href="/audit">Start Diagnostic</Link>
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
