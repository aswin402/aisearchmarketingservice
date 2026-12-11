import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getAllResearchStudies, getResearchStudyBySlug } from "@/lib/content";
import { getAuthor } from "@/data/authors";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ParallaxImageFrame } from "@/components/motion/ScrollPrimitives";
import { EditorialProse } from "@/components/content/EditorialProse";
import { EditorialFaq } from "@/components/home/EditorialFaq";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return getAllResearchStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getResearchStudyBySlug(slug);
  if (!study) return {};
  return {
    title: study.title,
    description: study.description,
    alternates: { canonical: `/research/${study.slug}` },
  };
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getResearchStudyBySlug(slug);
  if (!study) notFound();

  const author = getAuthor(study.authorSlug);

  return (
    <article className="bg-[var(--color-paper)]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Research", path: "/research" },
            { name: study.title, path: `/research/${study.slug}` },
          ]),
          buildArticleSchema({
            title: study.title,
            description: study.description,
            urlPath: `/research/${study.slug}`,
            publishedAt: study.publishedAt,
            updatedAt: study.updatedAt,
            image: study.coverImage,
            author,
            type: "Article",
          }),
          ...(study.faq && study.faq.length > 0 ? [buildFaqSchema(study.faq)!] : []),
        ]}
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
          <Link href="/research" className="hover:text-[var(--color-ink)]">
            Research
          </Link>
          <span>/</span>
          <span className="text-[var(--color-ink)] font-medium">Study</span>
        </nav>

        <span className="w-fit rounded-[6px] bg-[var(--color-fog)] border border-[var(--color-mist)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--color-ink)] tabular-nums">
          {study.sampleSize} · Updated {study.updatedAt}
        </span>

        <h1 className="font-flecha-display text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)] max-w-[24ch]">
          {study.title}
        </h1>

        <p className="text-[18px] leading-[1.5] text-[var(--color-graphite)] max-w-[60ch]">
          {study.keyFinding}
        </p>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-3">
          {study.metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-5 flex flex-col gap-1.5"
            >
              <span className="text-[30px] font-semibold tracking-[-0.03em] tabular-nums text-[var(--color-ink)] leading-none">
                {metric.value}
              </span>
              <span className="text-[14px] font-semibold text-[var(--color-ink)]">
                {metric.label}
              </span>
              <span className="text-[12.5px] text-[var(--color-graphite)] leading-snug">
                {metric.context}
              </span>
            </div>
          ))}
        </div>
      </header>

      <div className="page-frame pb-10">
        <ParallaxImageFrame
          src={study.coverImage}
          alt={study.coverAlt}
          aspectClassName="aspect-[16/8] max-h-[500px]"
          priority
          sizes="(max-width: 1200px) 100vw, 1200px"
        />
      </div>

      <div className="page-frame pb-16 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="lg:col-span-3 lg:sticky lg:top-28 flex flex-col gap-5">
          <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-5 flex flex-col gap-2">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              Lead researcher
            </h2>
            <p className="text-[15px] font-semibold text-[var(--color-ink)]">
              {author.name}
            </p>
            <p className="text-[13px] text-[var(--color-graphite)] leading-[1.5]">
              {author.credentials}
            </p>
          </div>

          <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-5 flex flex-col gap-2.5">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              Engines covered
            </h2>
            <ul className="flex flex-col gap-1.5 text-[13.5px] text-[var(--color-ink)]">
              {study.enginesCovered.map((eng) => (
                <li key={eng} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
                  <span>{eng}</span>
                </li>
              ))}
            </ul>
          </div>

          <Button
            asChild
            className="w-full h-11 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00]"
          >
            <Link href="/audit">
              <span>Benchmark your domain</span>
              <ArrowRight className="size-4 ml-1.5" />
            </Link>
          </Button>
        </aside>

        <div className="lg:col-span-8 lg:col-start-5 flex flex-col gap-8">
          <section className="rounded-[12px] border border-[var(--color-mist)] border-l-[3px] border-l-[var(--color-ember)] bg-[var(--color-fog)] p-6 flex flex-col gap-2">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[var(--color-ink)]">
              Key takeaway
            </h2>
            <p className="text-[16px] leading-[1.6] text-[var(--color-ink)]">
              {study.tldr}
            </p>
          </section>

          <EditorialProse html={study.html} />
        </div>
      </div>

      {study.faq && study.faq.length > 0 && (
        <EditorialFaq
          heading="Research methodology questions"
          items={study.faq}
          surface="surface"
        />
      )}
    </article>
  );
}
