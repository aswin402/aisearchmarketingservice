import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
    <div className="bg-[var(--color-paper)] pt-12 pb-20 md:pt-16 md:pb-24">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />

      <section className="page-frame flex flex-col gap-10 md:gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 flex flex-col gap-3.5">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Editorial Field Guides
            </span>
            <h1 className="font-flecha-display text-[clamp(2.5rem,4.8vw,4.2rem)] leading-[1.05] tracking-[-0.03em] text-[var(--color-ink)]">
              AI search field guides
            </h1>
            <p className="text-[18px] leading-[1.5] text-[var(--color-graphite)] max-w-[58ch]">
              Concrete technical playbooks on crawler architecture, RAG passage design, connected schema, and attribution, written and edited by practitioners without automated filler.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-5 text-[14px]">
            <Link
              href="/research"
              className="inline-flex items-center gap-1 font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)]"
            >
              <span>Original studies</span>
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              href="/glossary"
              className="font-semibold text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-mist)] hover:decoration-[var(--color-ink)]"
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
