import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    <div className="pt-28 md:pt-36">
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
      <section className="page-frame pb-16 md:pb-24">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-[14px] text-[var(--muted-ink)]"
        >
          <Link href="/" className="hover:text-[var(--ink)]">
            Home
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[var(--ink)]">
            Services
          </Link>
          <span>/</span>
          <span className="text-[var(--ink)]">{service.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 bg-[var(--surface)] p-7 md:p-10 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <span className="text-[length:var(--step-small)] font-medium text-[var(--accent-brand)]">
                {service.group}
              </span>
              <h1 className="font-display font-extrabold leading-[0.95] tracking-[-0.035em] text-[clamp(2.2rem,4.8vw,4.3rem)] text-[var(--ink)]">
                {service.name}
              </h1>
              <p className="text-[length:var(--step-lead)] leading-[1.45] text-[var(--ink)] max-w-[46ch]">
                {service.heroStatement}
              </p>
              <p className="text-[length:var(--step-body)] leading-relaxed text-[var(--ink)] max-w-[54ch]">
                <strong className="font-semibold text-[var(--accent-brand)]">
                  Built for:
                </strong>{" "}
                {service.whoItIsFor}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <Button
                asChild
                className="h-12 px-7 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium hover:bg-[var(--ink)] hover:text-[var(--bg)]"
              >
                <Link href={`/contact?service=${service.slug}`}>
                  Scope {service.shortName}
                </Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="h-12 px-7 rounded-none bg-[var(--bg)] text-[var(--ink)] font-medium hover:bg-[var(--surface-raised)]"
              >
                <Link href="/audit">Run Diagnostic First</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <ParallaxImageFrame
              src={service.image}
              alt={service.imageAlt}
              aspectClassName="w-full min-h-[380px] h-full"
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>
        </div>
      </section>

      {/* Equal-Height Outcomes Strip */}
      <section className="bg-[var(--surface)] py-16">
        <div className="page-frame grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {service.outcomes.map((metric) => (
            <div
              key={metric.label}
              className="h-full bg-[var(--bg)] p-7 flex flex-col justify-between gap-2"
            >
              <span className="text-[length:var(--step-small)] text-[var(--muted-ink)]">
                {metric.label}
              </span>
              <span className="font-display text-[38px] font-bold tabular-nums text-[var(--accent-brand)] leading-none">
                {metric.value}
              </span>
              <p className="text-[length:var(--step-small)] text-[var(--ink)] leading-snug pt-1">
                {metric.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Sticky Left Deliverables + Scrolling Right Execution Sequence (Balanced 50/50) */}
      <section className="py-20 md:py-28 bg-[var(--bg)]">
        <div className="page-frame grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <div className="lg:sticky lg:top-28 bg-[var(--surface)] p-7 md:p-9 flex flex-col gap-6">
            <h2 className="font-display text-[length:var(--step-head)] font-bold tracking-[-0.025em] text-[var(--ink)]">
              What ships
            </h2>
            <ul className="flex flex-col gap-3">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="bg-[var(--bg)] p-5 text-[length:var(--step-body)] leading-relaxed text-[var(--ink)]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="font-display text-[length:var(--step-head)] font-bold tracking-[-0.025em] text-[var(--ink)]">
              Execution sequence
            </h2>
            <ol className="flex flex-col gap-5">
              {service.process.map((step, idx) => (
                <li
                  key={step.title}
                  className="bg-[var(--surface)] p-7 md:p-8 flex flex-col gap-3"
                >
                  <span className="text-[length:var(--step-small)] font-semibold tabular-nums text-[var(--accent-brand)]">
                    Stage {idx + 1} of {service.process.length}
                  </span>
                  <h3 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="text-[length:var(--step-body)] leading-relaxed text-[var(--ink)]">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Strictly Equal-Height Related Blueprint + Related Field Guides */}
      <section className="py-20 bg-[var(--surface)]">
        <div className="page-frame grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {relatedCaseStudy && (
            <div className="h-full bg-[var(--bg)] p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-[length:var(--step-small)] text-[var(--accent-brand)]">
                  Representative Architecture Blueprint
                </span>
                <h2 className="font-display text-[length:var(--step-lead)] font-bold leading-tight text-[var(--ink)]">
                  {relatedCaseStudy.title}
                </h2>
                <p className="text-[length:var(--step-body)] text-[var(--ink)] leading-relaxed">
                  {relatedCaseStudy.summary}
                </p>
              </div>
              <Link
                href={`/case-studies/${relatedCaseStudy.slug}`}
                className="text-[length:var(--step-small)] font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent-brand)] hover:text-[var(--accent-brand)] w-fit"
              >
                Inspect full blueprint
              </Link>
            </div>
          )}

          <div className="h-full bg-[var(--bg)] p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <span className="text-[length:var(--step-small)] text-[var(--accent-brand)]">
                Technical Reading
              </span>
              <h2 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
                Related field guides
              </h2>
              <div className="flex flex-col gap-3">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="bg-[var(--surface)] p-5 flex flex-col gap-1.5 hover:bg-[var(--surface-raised)] transition-colors"
                  >
                    <span className="text-[14px] text-[var(--accent-brand)] tabular-nums">
                      {post.category} · {post.readingTimeMinutes} min read
                    </span>
                    <span className="text-[length:var(--step-body)] font-medium text-[var(--ink)]">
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
