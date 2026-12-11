import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getServiceBySlug, services } from "@/data/services";
import { getBlogPostBySlug, getCaseStudyBySlug } from "@/lib/content";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ParallaxImageFrame } from "@/components/motion/ScrollPrimitives";
import { EditorialFaq } from "@/components/home/EditorialFaq";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: `${service.name} Service`,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedCaseStudy = getCaseStudyBySlug(service.relatedCaseStudySlug);
  const relatedPosts = service.relatedBlogSlugs
    .map((blogSlug) => getBlogPostBySlug(blogSlug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  return (
    <div className="bg-[var(--color-paper)]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.name, path: `/services/${service.slug}` },
          ]),
          buildServiceSchema(service),
          ...(service.faq.length > 0 ? [buildFaqSchema(service.faq)] : []),
        ]}
      />

      {/* Equal-Height Hero Split */}
      <section className="page-frame pt-10 pb-14 md:pt-14 md:pb-16">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-[13px] text-[var(--color-pewter)]"
        >
          <Link href="/" className="hover:text-[var(--color-ink)]">
            Home
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[var(--color-ink)]">
            Services
          </Link>
          <span>/</span>
          <span className="text-[var(--color-ink)] font-medium">
            {service.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <span className="w-fit rounded-[6px] bg-[var(--color-paper)] border border-[var(--color-mist)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--color-ink)]">
                {service.group}
              </span>
              <h1 className="font-flecha-display text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)]">
                {service.name}
              </h1>
              <p className="text-[18px] leading-[1.48] text-[var(--color-graphite)] max-w-[50ch]">
                {service.heroStatement}
              </p>
              <p className="text-[15px] leading-[1.55] text-[var(--color-graphite)] max-w-[54ch]">
                <strong className="font-semibold text-[var(--color-ink)]">
                  Built for:
                </strong>{" "}
                {service.whoItIsFor}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                asChild
                className="h-11 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00]"
              >
                <Link href={`/contact?service=${service.slug}`}>
                  <span>Scope {service.shortName}</span>
                  <ArrowRight className="size-4 ml-1.5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 px-5 rounded-[12px] border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-ink)] font-semibold text-[14px] hover:bg-[var(--color-fog)]"
              >
                <Link href="/audit">Run diagnostic first</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <ParallaxImageFrame
              src={service.image}
              alt={service.imageAlt}
              aspectClassName="w-full min-h-[340px] h-full"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Equal-Height Outcomes Strip */}
      <section className="bg-[var(--color-fog)] py-12 md:py-16 border-y border-[var(--color-mist)]/50">
        <div className="page-frame grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {service.outcomes.map((metric) => (
            <div
              key={metric.label}
              className="h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col justify-between gap-2"
            >
              <span className="text-[13px] font-medium text-[var(--color-pewter)]">
                {metric.label}
              </span>
              <span className="text-[34px] font-semibold tracking-[-0.03em] tabular-nums text-[var(--color-ink)] leading-none">
                {metric.value}
              </span>
              <p className="text-[14px] text-[var(--color-graphite)] leading-[1.45] pt-1">
                {metric.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sticky Left Deliverables + Scrolling Right Execution Sequence */}
      <section className="py-16 md:py-20 bg-[var(--color-paper)]">
        <div className="page-frame grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          <div className="lg:sticky lg:top-28 rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-8 flex flex-col gap-5">
            <h2 className="type-heading text-[var(--color-ink)]">What ships</h2>
            <ul className="flex flex-col gap-2.5">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="rounded-[12px] border border-[var(--color-mist)]/70 bg-[var(--color-paper)] p-4 text-[14.5px] leading-[1.5] text-[var(--color-ink)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5">
            <h2 className="type-heading text-[var(--color-ink)]">
              Execution sequence
            </h2>
            <ol className="flex flex-col gap-4">
              {service.process.map((step, idx) => (
                <li
                  key={step.title}
                  className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col gap-2.5"
                >
                  <span className="w-fit rounded-[6px] bg-[var(--color-fog)] px-2.5 py-0.5 text-[12px] font-semibold tabular-nums text-[var(--color-ink)]">
                    Stage 0{idx + 1} of 0{service.process.length}
                  </span>
                  <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-[var(--color-graphite)]">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Equal-Height Related Blueprint + Related Field Guides */}
      <section className="py-16 md:py-20 bg-[var(--color-fog)]">
        <div className="page-frame grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {relatedCaseStudy && (
            <div className="h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
                  Representative Architecture Blueprint
                </span>
                <h2 className="type-heading-sm text-[var(--color-ink)]">
                  {relatedCaseStudy.title}
                </h2>
                <p className="text-[15px] text-[var(--color-graphite)] leading-[1.55]">
                  {relatedCaseStudy.summary}
                </p>
              </div>
              <Link
                href={`/case-studies/${relatedCaseStudy.slug}`}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] w-fit"
              >
                <span>Inspect full blueprint</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          )}

          <div className="h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 md:p-8 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-4">
              <span className="text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
                Technical Reading
              </span>
              <h2 className="type-heading-sm text-[var(--color-ink)]">
                Related field guides
              </h2>
              <div className="flex flex-col gap-2.5">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="rounded-[12px] border border-[var(--color-fog)] bg-[var(--color-fog)]/70 p-4 flex flex-col gap-1 hover:border-[var(--color-ink)] hover:bg-[var(--color-paper)] transition-colors"
                  >
                    <span className="text-[12px] text-[var(--color-pewter)] tabular-nums">
                      {post.category} · {post.readingTimeMinutes} min read
                    </span>
                    <span className="text-[15px] font-semibold text-[var(--color-ink)]">
                      {post.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {service.faq.length > 0 && (
        <EditorialFaq heading="Service questions" items={service.faq} />
      )}
    </div>
  );
}
