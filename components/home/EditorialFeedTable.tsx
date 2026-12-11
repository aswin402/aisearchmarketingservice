"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { BlogPost, ResearchStudy } from "@/lib/content";
import { homepageData } from "@/data/homepage";
import { cn } from "@/lib/utils";

interface EditorialFeedTableProps {
  studies: ResearchStudy[];
  posts: BlogPost[];
}

interface ResourceCardItem {
  title: string;
  excerpt: string;
  href: string;
  kind: "research" | "blog";
  category: string;
  meta: string;
  date: string;
  image: string;
  imageAlt: string;
}

export function EditorialFeedTable({
  studies,
  posts,
}: EditorialFeedTableProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<"all" | "research" | "blog">("all");
  const [scrollProgress, setScrollProgress] = useState(0);

  const items = useMemo<ResourceCardItem[]>(() => {
    const studyCards: ResourceCardItem[] = studies.map((s) => ({
      title: s.title,
      excerpt: s.tldr || s.description,
      href: `/research/${s.slug}`,
      kind: "research",
      category: "Benchmark Study",
      meta: `${s.readingTimeMinutes} min read`,
      date: s.updatedAt,
      image: s.coverImage,
      imageAlt: s.coverAlt,
    }));

    const postCards: ResourceCardItem[] = posts.map((p) => ({
      title: p.title,
      excerpt: p.description,
      href: `/blog/${p.slug}`,
      kind: "blog",
      category: p.category,
      meta: `${p.readingTimeMinutes} min read`,
      date: p.updatedAt,
      image: p.coverImage,
      imageAlt: p.coverAlt,
    }));

    const merged = [...studyCards, ...postCards];
    if (filter === "all") return merged;
    return merged.filter((item) => item.kind === filter);
  }, [studies, posts, filter]);

  const handleScrollUpdate = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress(Math.min(1, Math.max(0, el.scrollLeft / max)));
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="research-feed-heading"
      className="py-16 md:py-20 bg-[var(--color-paper)]"
    >
      <div className="page-frame flex flex-col gap-8 md:gap-10">
        {/* Header + Filter Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2.5 max-w-[54ch]">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Editorial & Benchmarks
            </span>
            <h2
              id="research-feed-heading"
              className="type-heading-lg text-[var(--color-ink)]"
            >
              {homepageData.researchFeed.heading}
            </h2>
            <p className="text-[16px] leading-[1.5] text-[var(--color-graphite)]">
              {homepageData.researchFeed.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-[12px] bg-[var(--color-fog)] p-1 border border-[var(--color-mist)]/60">
              {(
                [
                  { id: "all", label: `All (${studies.length + posts.length})` },
                  { id: "research", label: `Research (${studies.length})` },
                  { id: "blog", label: `Field Guides (${posts.length})` },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFilter(tab.id);
                      scrollerRef.current?.scrollTo({ left: 0 });
                      setScrollProgress(0);
                    }}
                    className={cn(
                      "min-h-[36px] px-3 py-1 rounded-[8px] text-[13px] font-medium transition-colors",
                      active
                        ? "bg-[var(--color-paper)] text-[var(--color-ink)] font-semibold border border-[var(--color-mist)]"
                        : "text-[var(--color-graphite)] hover:text-[var(--color-ink)]"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Brex Article / Resource Card Horizontal Carousel Strip */}
        <div
          ref={scrollerRef}
          onScroll={handleScrollUpdate}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group snap-start shrink-0 w-[85vw] sm:w-[340px] lg:w-[360px] rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] overflow-hidden flex flex-col justify-between transition-colors hover:border-[var(--color-ink)]"
            >
              <div className="flex flex-col">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--color-fog)] border-b border-[var(--color-fog)]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="360px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-[12px]">
                    <span className="rounded-[6px] bg-[var(--color-fog)] px-2 py-0.5 font-medium text-[var(--color-ink)]">
                      {item.category}
                    </span>
                    <span className="text-[var(--color-pewter)] tabular-nums">
                      {item.meta}
                    </span>
                  </div>

                  <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.015em] text-[var(--color-ink)] group-hover:text-[var(--color-ember)] transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  <p className="text-[14px] leading-[1.48] text-[var(--color-graphite)] line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-5 pt-2 flex items-center justify-between text-[13px]">
                <span className="text-[var(--color-pewter)] tabular-nums">
                  Updated {item.date}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-ember)] transition-colors">
                  Read
                  <ArrowUpRight className="size-3.5 text-[var(--color-ember)]" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Brex Carousel Navigation Controls: Circular Paper buttons left + faint progress track + full archive links right */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll resources left"
              className="size-10 rounded-full border border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-ink)] flex items-center justify-center hover:border-[var(--color-ink)] transition-colors"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll resources right"
              className="size-10 rounded-full border border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-ink)] flex items-center justify-center hover:border-[var(--color-ink)] transition-colors"
            >
              <ArrowRight className="size-4" />
            </button>

            {/* Subtle horizontal scroll progress indicator */}
            <div className="hidden sm:block w-36 h-[2px] rounded-full bg-[var(--color-fog)] overflow-hidden ml-2">
              <div
                style={{
                  width: `${Math.max(18, Math.round(scrollProgress * 100))}%`,
                }}
                className="h-full bg-[var(--color-ink)] transition-all duration-150"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[14px]">
            <Link
              href="/research"
              className="font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] transition-colors"
            >
              All research studies
            </Link>
            <Link
              href="/blog"
              className="font-semibold text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-mist)] hover:decoration-[var(--color-ink)] transition-colors"
            >
              All editorial guides ({posts.length})
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
