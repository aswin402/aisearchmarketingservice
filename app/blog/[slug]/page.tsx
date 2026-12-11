import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/content";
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
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [{ url: post.coverImage, alt: post.coverAlt }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const author = getAuthor(post.authorSlug);
  const related = getAllBlogPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  return (
    <article className="bg-[var(--color-paper)]">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
          buildArticleSchema({
            title: post.title,
            description: post.description,
            urlPath: `/blog/${post.slug}`,
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
            image: post.coverImage,
            author,
            type: "BlogPosting",
          }),
          ...(post.faq && post.faq.length > 0 ? [buildFaqSchema(post.faq)!] : []),
        ]}
      />

      {/* Article Header */}
      <header className="page-frame pt-10 pb-10 md:pt-14 md:pb-12 flex flex-col gap-6">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[13px] text-[var(--color-pewter)]"
        >
          <Link href="/" className="hover:text-[var(--color-ink)]">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[var(--color-ink)]">
            Blog
          </Link>
          <span>/</span>
          <span className="text-[var(--color-ink)] font-medium">
            {post.category}
          </span>
        </nav>

        <div className="max-w-[56rem] flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2.5 text-[13px]">
            <span className="rounded-[6px] bg-[var(--color-fog)] border border-[var(--color-mist)] px-2.5 py-0.5 font-semibold text-[var(--color-ink)]">
              {post.category}
            </span>
            <span className="text-[var(--color-pewter)] tabular-nums">
              Published {post.publishedAt} · Updated {post.updatedAt} ·{" "}
              {post.readingTimeMinutes} min read
            </span>
          </div>

          <h1 className="font-flecha-display text-[clamp(2.1rem,4.4vw,3.75rem)] leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)]">
            {post.title}
          </h1>

          <p className="text-[18px] md:text-[20px] leading-[1.48] text-[var(--color-graphite)] max-w-[58ch]">
            {post.description}
          </p>
        </div>

        {/* Author attribution strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] px-5 py-4 max-w-[56rem]">
          <div className="flex flex-col gap-0.5">
            <span className="text-[15px] font-semibold text-[var(--color-ink)]">
              {author.name} — {author.role}
            </span>
            <span className="text-[13px] text-[var(--color-graphite)]">
              {author.credentials}
            </span>
          </div>
          <Link
            href="/about#editorial-standards"
            className="text-[13px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] shrink-0"
          >
            Editorial standards
          </Link>
        </div>
      </header>

      {/* Cover Photograph with GSAP Parallax */}
      <div className="page-frame pb-10 md:pb-14">
        <ParallaxImageFrame
          src={post.coverImage}
          alt={post.coverAlt}
          aspectClassName="aspect-[16/9] max-h-[540px]"
          priority
          sizes="(max-width: 1200px) 100vw, 1200px"
        />
      </div>

      {/* Body Grid */}
      <div className="page-frame pb-16 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="lg:col-span-3 lg:sticky lg:top-28 flex flex-col gap-5">
          {post.headings.length > 0 && (
            <nav
              aria-label="Table of contents"
              className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-5 flex flex-col gap-3"
            >
              <h2 className="text-[13px] font-semibold text-[var(--color-ink)]">
                In this guide
              </h2>
              <ul className="flex flex-col gap-2">
                {post.headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                    <a
                      href={`#${h.id}`}
                      className="text-[13px] leading-snug text-[var(--color-graphite)] hover:text-[var(--color-ember)] transition-colors"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-5 flex flex-col gap-3.5">
            <h2 className="text-[16px] font-semibold text-[var(--color-ink)]">
              Check your own citation readiness
            </h2>
            <p className="text-[13.5px] text-[var(--color-graphite)] leading-[1.5]">
              Test your crawler posture, schema graph, and answer-first structure across five engines.
            </p>
            <Button
              asChild
              className="w-full h-10 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[13.5px] hover:bg-[#e04f00]"
            >
              <Link href="/audit">
                <span>Run AI audit</span>
                <ArrowRight className="size-3.5 ml-1.5" />
              </Link>
            </Button>
          </div>
        </aside>

        <div className="lg:col-span-8 lg:col-start-5 flex flex-col gap-8">
          <section
            aria-label="Executive summary"
            className="rounded-[12px] border border-[var(--color-mist)] border-l-[3px] border-l-[var(--color-ember)] bg-[var(--color-fog)] p-6 flex flex-col gap-2"
          >
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-[var(--color-ink)]">
              Direct summary (TL;DR)
            </h2>
            <p className="text-[16px] leading-[1.6] text-[var(--color-ink)]">
              {post.tldr}
            </p>
          </section>

          <EditorialProse html={post.html} />

          {/* Tags & Author Bio Footer */}
          <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 flex flex-col gap-4 mt-4">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[6px] border border-[var(--color-mist)] bg-[var(--color-paper)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--color-graphite)]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-1 pt-1">
              <p className="text-[15px] font-semibold text-[var(--color-ink)]">
                About {author.name}
              </p>
              <p className="text-[14px] text-[var(--color-graphite)] leading-[1.55]">
                {author.bio}
              </p>
            </div>
          </div>
        </div>
      </div>

      {post.faq && post.faq.length > 0 && (
        <EditorialFaq
          heading="Questions on this topic"
          items={post.faq}
          surface="surface"
        />
      )}

      {/* Related Guides */}
      <section className="py-16 md:py-20 bg-[var(--color-paper)]">
        <div className="page-frame flex flex-col gap-8">
          <h2 className="type-heading text-[var(--color-ink)]">
            Continue reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="group rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col justify-between gap-4 hover:border-[var(--color-ink)] transition-colors"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-[12px] text-[var(--color-pewter)] tabular-nums">
                    {item.category} · {item.readingTimeMinutes} min read
                  </span>
                  <h3 className="text-[17px] font-semibold leading-snug text-[var(--color-ink)] group-hover:text-[var(--color-ember)] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center justify-between text-[13px] text-[var(--color-pewter)]">
                  <span>Updated {item.updatedAt}</span>
                  <ArrowUpRight className="size-4 text-[var(--color-ember)]" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
