import type { Metadata } from "next";
import Link from "next/link";
import { getAllBlogPosts } from "@/lib/content";
import { buildBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { BlogExplorer } from "@/components/blog/BlogExplorer";

export const metadata: Metadata = {
  title: "AI Search, GEO & AEO Editorial Blog",
  description:
    "Human-researched field guides on Generative Engine Optimization, Answer Engine Optimization, llms.txt crawler governance, JSON-LD entity graphs, and Share of Model measurement.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="pt-28 md:pt-36 pb-24 md:pb-36">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <section className="page-frame flex flex-col gap-12 md:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-5">
            <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.5rem,6vw,5.2rem)] text-[var(--ink)]">
              AI search field guides
            </h1>
            <p className="text-[18px] md:text-[20px] leading-[1.55] text-[var(--muted-ink)] max-w-[54ch]">
              Concrete technical playbooks on crawler architecture, RAG passage design, connected schema, and attribution, written and edited by practitioners without automated filler.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end gap-6">
            <Link
              href="/research"
              className="text-[15px] font-medium text-[var(--accent-brand)] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              Read original studies
            </Link>
            <Link
              href="/glossary"
              className="text-[15px] font-medium text-[var(--muted-ink)] underline underline-offset-4 hover:text-[var(--ink)]"
            >
              AI Search Glossary
            </Link>
          </div>
        </div>

        <BlogExplorer posts={posts} />
      </section>
    </div>
  );
}
