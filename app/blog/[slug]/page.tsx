import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
    <article className="pt-28 md:pt-36">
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
      <header className="page-frame pb-12 md:pb-16 flex flex-col gap-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[14px] text-[var(--muted-ink)]">
          <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[var(--ink)]">Blog</Link>
          <span>/</span>
          <span className="text-[var(--ink)]">{post.category}</span>
        </nav>

        <div className="max-w-[58rem] flex flex-col gap-5">
          <span className="text-[14px] font-medium text-[var(--accent-brand)] tabular-nums">
            {post.category} · Published {post.publishedAt} · Last updated{" "}
            {post.updatedAt} · {post.readingTimeMinutes} min read
          </span>
          <h1 className="font-display font-extrabold leading-[0.98] tracking-[-0.03em] text-[clamp(2.1rem,4.6vw,4.1rem)] text-[var(--ink)]">
            {post.title}
          </h1>
          <p className="text-[19px] md:text-[21px] leading-[1.5] text-[var(--muted-ink)] max-w-[54ch]">
            {post.description}
          </p>
        </div>

        {/* Author attribution strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[var(--surface)] px-6 py-4 max-w-[58rem]">
          <div className="flex flex-col gap-0.5">
            <span className="text-[16px] font-semibold text-[var(--ink)]">
              {author.name} — {author.role}
            </span>
            <span className="text-[14px] text-[var(--muted-ink)]">
              {author.credentials}
            </span>
          </div>
          <Link
            href="/about#editorial-standards"
            className="text-[13px] font-medium text-[var(--accent-brand)] underline underline-offset-4 shrink-0"
          >
            Editorial standards
          </Link>
        </div>
      </header>

      {/* Cover Photograph with Subtle Parallax */}
      <div className="page-frame pb-12 md:pb-16">
        <ParallaxImageFrame
          src={post.coverImage}
          alt={post.coverAlt}
          aspectClassName="aspect-[16/9] max-h-[620px]"
          priority
          sizes="100vw"
        />
      </div>

      {/* Body Grid: Sticky Table of Contents + Answer-First TL;DR + Markdown Prose */}
      <div className="page-frame pb-20 md:pb-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <aside className="lg:col-span-3 lg:sticky lg:top-28 flex flex-col gap-8">
          {post.headings.length > 0 && (
            <nav aria-label="Table of contents" className="bg-[var(--surface)] p-6 flex flex-col gap-3">
              <h2 className="text-[14px] font-semibold text-[var(--ink)]">
                In this guide
              </h2>
              <ul className="flex flex-col gap-2">
                {post.headings.map((h) => (
                  <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                    <a
                      href={`#${h.id}`}
                      className="text-[14px] leading-snug text-[var(--muted-ink)] hover:text-[var(--accent-brand)] transition-colors"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="bg-[var(--surface)] p-6 flex flex-col gap-4">
            <h2 className="font-display text-[19px] font-bold text-[var(--ink)]">
              Check your own site’s citation readiness
            </h2>
            <p className="text-[14px] text-[var(--muted-ink)] leading-relaxed">
              Test your crawler posture, schema graph, and answer-first structure across five engines.
            </p>
            <Button
              asChild
              className="w-full h-11 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium hover:bg-[var(--ink)] hover:text-[var(--bg)]"
            >
              <Link href="/audit">Run AI Audit</Link>
            </Button>
          </div>
        </aside>

        <div className="lg:col-span-8 lg:col-start-5 flex flex-col gap-10">
          {/* GEO Direct Answer TL;DR Summary Box */}
          <section
            aria-label="Executive summary"
            className="bg-[var(--surface)] border-l-4 border-[var(--accent-brand)] p-6 md:p-8 flex flex-col gap-2"
          >
            <h2 className="text-[15px] font-semibold text-[var(--accent-brand)]">
              Direct summary (TL;DR)
            </h2>
            <p className="text-[17px] leading-[1.6] text-[var(--ink)]">
              {post.tldr}
            </p>
          </section>

          <EditorialProse html={post.html} />

          {/* Tags & Author Bio Footer */}
          <div className="bg-[var(--surface)] p-7 flex flex-col gap-4 mt-6">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-[var(--bg)] px-3 py-1 text-[13px] text-[var(--muted-ink)]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-1 pt-2">
              <p className="text-[16px] font-semibold text-[var(--ink)]">
                About {author.name}
              </p>
              <p className="text-[15px] text-[var(--muted-ink)] leading-relaxed">
                {author.bio}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Matching Visible FAQ Section */}
      {post.faq && post.faq.length > 0 && (
        <EditorialFaq
          heading="Questions on this topic"
          items={post.faq}
          surface="surface"
        />
      )}

      {/* Related Guides */}
      <section className="py-20 bg-[var(--bg)]">
        <div className="page-frame flex flex-col gap-8">
          <h2 className="font-display text-[clamp(1.7rem,3vw,2.4rem)] font-bold text-[var(--ink)]">
            Continue reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="bg-[var(--surface)] p-6 flex flex-col justify-between gap-4 hover:bg-[var(--surface-raised)] transition-colors"
              >
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] text-[var(--accent-brand)]">
                    {item.category} · {item.readingTimeMinutes} min read
                  </span>
                  <h3 className="font-display text-[19px] font-bold leading-snug text-[var(--ink)]">
                    {item.title}
                  </h3>
                </div>
                <span className="text-[14px] text-[var(--muted-ink)]">
                  Updated {item.updatedAt}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
