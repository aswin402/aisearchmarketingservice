"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/lib/content";
import {
  ChoreographedReveal,
  ParallaxImageFrame,
} from "@/components/motion/ScrollPrimitives";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface BlogExplorerProps {
  posts: BlogPost[];
}

export function BlogExplorer({ posts }: BlogExplorerProps) {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [posts, selectedCategory, query]);

  const leadPost = filtered[0];
  const restPosts = filtered.slice(1);

  return (
    <div className="flex flex-col gap-10">
      {/* Brex Filter Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative isolate min-h-[40px] px-3.5 py-1.5 rounded-[6px] border text-[13px] font-medium transition-colors",
                  active
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                    : "border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-graphite)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="blog-cat-pill"
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 rounded-[6px] bg-[var(--color-ink)] z-0"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-4">
          <label htmlFor="blog-search" className="sr-only">
            Filter articles by topic
          </label>
          <Input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter guides by topic, engine, or schema..."
            className="h-11 rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-mist)] text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-steel)] focus-visible:ring-2 focus-visible:ring-[var(--color-ember)]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-10 flex flex-col gap-3">
          <p className="text-[18px] font-semibold text-[var(--color-ink)]">
            No guides match “{query}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="w-fit text-[14px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] transition-colors"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          {/* Featured Lead Story */}
          {leadPost && (
            <ChoreographedReveal>
              <article className="grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] overflow-hidden">
                <Link
                  href={`/blog/${leadPost.slug}`}
                  className="lg:col-span-6 flex group"
                >
                  <ParallaxImageFrame
                    src={leadPost.coverImage}
                    alt={leadPost.coverAlt}
                    className="rounded-none border-0"
                    aspectClassName="w-full min-h-[280px] lg:min-h-[380px] h-full"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-3.5">
                    <div className="flex flex-wrap items-center gap-2 text-[12px]">
                      <span className="rounded-[6px] bg-[var(--color-fog)] px-2.5 py-0.5 font-semibold text-[var(--color-ink)]">
                        {leadPost.category}
                      </span>
                      <span className="text-[var(--color-pewter)] tabular-nums">
                        Updated {leadPost.updatedAt} ·{" "}
                        {leadPost.readingTimeMinutes} min read
                      </span>
                    </div>

                    <h2 className="type-heading text-[var(--color-ink)]">
                      <Link
                        href={`/blog/${leadPost.slug}`}
                        className="hover:text-[var(--color-ember)] transition-colors"
                      >
                        {leadPost.title}
                      </Link>
                    </h2>

                    <p className="text-[15.5px] leading-[1.55] text-[var(--color-graphite)]">
                      {leadPost.description}
                    </p>
                  </div>

                  <Link
                    href={`/blog/${leadPost.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] transition-colors w-fit"
                  >
                    <span>Read complete playbook</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>
            </ChoreographedReveal>
          )}

          {/* Equal-Height 3-Column Brex Article Grid */}
          {restPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {restPosts.map((post, idx) => (
                <ChoreographedReveal
                  key={post.slug}
                  delay={(idx % 3) * 0.05}
                  className="h-full"
                >
                  <article className="group h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] overflow-hidden flex flex-col justify-between transition-colors hover:border-[var(--color-ink)]">
                    <div className="flex flex-col">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative aspect-[16/9] w-full overflow-hidden block bg-[var(--color-fog)] border-b border-[var(--color-fog)]"
                      >
                        <Image
                          src={post.coverImage}
                          alt={post.coverAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </Link>
                      <div className="p-6 flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2 text-[12px]">
                          <span className="rounded-[6px] bg-[var(--color-fog)] px-2 py-0.5 font-medium text-[var(--color-ink)]">
                            {post.category}
                          </span>
                          <span className="text-[var(--color-pewter)] tabular-nums">
                            {post.readingTimeMinutes} min read
                          </span>
                        </div>
                        <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--color-ink)]">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="hover:text-[var(--color-ember)] transition-colors"
                          >
                            {post.title}
                          </Link>
                        </h3>
                        <p className="text-[14px] leading-[1.5] text-[var(--color-graphite)] line-clamp-3">
                          {post.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-5 pt-2 flex items-center justify-between text-[13px] text-[var(--color-pewter)] tabular-nums">
                      <span>Updated {post.updatedAt}</span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 font-semibold text-[var(--color-ink)] hover:text-[var(--color-ember)] transition-colors"
                      >
                        Read
                        <ArrowUpRight className="size-3.5 text-[var(--color-ember)]" />
                      </Link>
                    </div>
                  </article>
                </ChoreographedReveal>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
