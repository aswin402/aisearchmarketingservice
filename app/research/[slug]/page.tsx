import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    <article className="pt-28 md:pt-36">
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

      <header className="page-frame pb-12 flex flex-col gap-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] text-[var(--muted-ink)]">
          <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
          <span>/</span>
          <Link href="/research" className="hover:text-[var(--ink)]">Research</Link>
          <span>/</span>
          <span className="text-[var(--ink)]">Study</span>
        </nav>

        <span className="text-[14px] font-medium text-[var(--accent-brand)] tabular-nums">
          {study.sampleSize} · Updated {study.updatedAt}
        </span>

        <h1 className="font-display font-extrabold leading-[0.96] tracking-[-0.03em] text-[clamp(2.1rem,4.6vw,4.1rem)] text-[var(--ink)] max-w-[24ch]">
          {study.title}
        </h1>

        <p className="text-[19px] leading-[1.55] text-[var(--muted-ink)] max-w-[58ch]">
          {study.keyFinding}
        </p>

        {/* Key Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
          {study.metrics.map((metric) => (
            <div key={metric.label} className="bg-[var(--surface)] p-6 flex flex-col gap-1.5">
              <span className="font-display text-[32px] font-bold tabular-nums text-[var(--accent-brand)] leading-none">
                {metric.value}
              </span>
              <span className="text-[15px] font-medium text-[var(--ink)]">
                {metric.label}
              </span>
              <span className="text-[13px] text-[var(--muted-ink)] leading-snug">
                {metric.context}
              </span>
            </div>
          ))}
        </div>
      </header>

      <div className="page-frame pb-12">
        <ParallaxImageFrame
          src={study.coverImage}
          alt={study.coverAlt}
          aspectClassName="aspect-[16/8] max-h-[540px]"
          priority
          sizes="100vw"
        />
      </div>

      <div className="page-frame pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <aside className="lg:col-span-3 lg:sticky lg:top-28 flex flex-col gap-6">
          <div className="bg-[var(--surface)] p-6 flex flex-col gap-3">
            <h2 className="text-[14px] font-semibold text-[var(--ink)]">
              Lead researcher
            </h2>
            <p className="text-[15px] font-medium text-[var(--ink)]">
              {author.name}
            </p>
            <p className="text-[13px] text-[var(--muted-ink)] leading-relaxed">
              {author.credentials}
            </p>
          </div>

          <div className="bg-[var(--surface)] p-6 flex flex-col gap-3">
            <h2 className="text-[14px] font-semibold text-[var(--ink)]">
              Engines covered
            </h2>
            <ul className="flex flex-col gap-1.5 text-[14px] text-[var(--muted-ink)]">
              {study.enginesCovered.map((eng) => (
                <li key={eng}>{eng}</li>
              ))}
            </ul>
          </div>

          <Button
            asChild
            className="w-full h-11 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium hover:bg-[var(--ink)] hover:text-[var(--bg)]"
          >
            <Link href="/audit">Benchmark your domain</Link>
          </Button>
        </aside>

        <div className="lg:col-span-8 lg:col-start-5 flex flex-col gap-10">
          <section className="bg-[var(--surface)] border-l-4 border-[var(--accent-brand)] p-6 md:p-8 flex flex-col gap-2">
            <h2 className="text-[15px] font-semibold text-[var(--accent-brand)]">
              Key takeaway
            </h2>
            <p className="text-[17px] leading-[1.6] text-[var(--ink)]">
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
