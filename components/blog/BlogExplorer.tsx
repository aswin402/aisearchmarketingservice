"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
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
    <div className="flex flex-col gap-14">
      {/* Filter Controls with isolated high-contrast sliding pill */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "relative isolate min-h-[44px] px-4 py-2 text-[14px] font-medium transition-colors",
                  active
                    ? "bg-[var(--accent-brand)] text-[var(--accent-ink)]"
                    : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-raised)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="blog-cat-pill"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 bg-[var(--accent-brand)] z-0"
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
            className="h-11 rounded-none bg-[var(--surface)] border-0 text-[var(--ink)] placeholder:text-[var(--muted-ink)]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[var(--surface)] p-12 flex flex-col gap-4">
          <p className="text-[length:var(--step-lead)] font-medium text-[var(--ink)]">
            No guides match “{query}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="w-fit text-[length:var(--step-small)] text-[var(--accent-brand)] underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          {/* Equal-Height Featured Lead Story with Parallax AI Photograph */}
          {leadPost && (
            <ChoreographedReveal>
              <article className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[var(--surface)]">
                <Link
                  href={`/blog/${leadPost.slug}`}
                  className="lg:col-span-6 flex group"
                >
                  <ParallaxImageFrame
                    src={leadPost.coverImage}
                    alt={leadPost.coverAlt}
                    aspectClassName="w-full min-h-[320px] lg:min-h-[420px] h-full"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="lg:col-span-6 p-7 md:p-10 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-4">
                    <span className="text-[14px] text-[var(--accent-brand)] tabular-nums">
                      {leadPost.category} · Updated {leadPost.updatedAt} ·{" "}
                      {leadPost.readingTimeMinutes} min read
                    </span>
                    <p className="font-display text-[length:var(--step-lead)] md:text-[clamp(1.45rem,2vw,1.9rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
                      <Link
                        href={`/blog/${leadPost.slug}`}
                        className="hover:text-[var(--accent-brand)] transition-colors"
                      >
                        {leadPost.title}
                      </Link>
                    </p>
                    <p className="text-[length:var(--step-body)] leading-relaxed text-[var(--ink)]">
                      {leadPost.description}
                    </p>
                  </div>

                  <Link
                    href={`/blog/${leadPost.slug}`}
                    className="text-[length:var(--step-body)] font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent-brand)] hover:text-[var(--accent-brand)] w-fit"
                  >
                    Read complete playbook
                  </Link>
                </div>
              </article>
            </ChoreographedReveal>
          )}

          {/* Strictly Equal-Height 3-Column Editorial Grid with Choreographed Entrances */}
          {restPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
              {restPosts.map((post, idx) => (
                <ChoreographedReveal
                  key={post.slug}
                  delay={(idx % 3) * 0.06}
                  className="h-full"
                >
                  <article className="group h-full bg-[var(--surface)] flex flex-col justify-between">
                    <div className="flex flex-col">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative aspect-[16/10] w-full overflow-hidden block"
                      >
                        <Image
                          src={post.coverImage}
                          alt={post.coverAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </Link>
                      <div className="p-6 flex flex-col gap-3">
                        <span className="text-[14px] text-[var(--accent-brand)] tabular-nums">
                          {post.category} · {post.readingTimeMinutes} min read
                        </span>
                        <p className="font-display text-[length:var(--step-lead)] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--ink)]">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="hover:text-[var(--accent-brand)] transition-colors"
                          >
                            {post.title}
                          </Link>
                        </p>
                        <p className="text-[length:var(--step-body)] leading-relaxed text-[var(--ink)]">
                          {post.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 pb-6 flex items-center justify-between text-[14px] text-[var(--muted-ink)] tabular-nums">
                      <span>Updated {post.updatedAt}</span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent-brand)] hover:text-[var(--accent-brand)]"
                      >
                        Read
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
