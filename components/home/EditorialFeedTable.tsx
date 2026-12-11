"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import type { BlogPost, ResearchStudy } from "@/lib/content";
import { homepageData } from "@/data/homepage";
import { ChoreographedReveal } from "@/components/motion/ScrollPrimitives";
import { cn } from "@/lib/utils";

interface EditorialFeedTableProps {
  studies: ResearchStudy[];
  posts: BlogPost[];
}

interface FeedRow {
  title: string;
  href: string;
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
  const researchRows: FeedRow[] = studies.map((s) => ({
    title: s.title,
    href: `/research/${s.slug}`,
    category: "Benchmark Study",
    meta: `${s.readingTimeMinutes} min read`,
    date: s.updatedAt,
    image: s.coverImage,
    imageAlt: s.coverAlt,
  }));

  const blogRows: FeedRow[] = posts.slice(0, 6).map((p) => ({
    title: p.title,
    href: `/blog/${p.slug}`,
    category: p.category,
    meta: `${p.readingTimeMinutes} min read`,
    date: p.updatedAt,
    image: p.coverImage,
    imageAlt: p.coverAlt,
  }));

  const [hoveredRow, setHoveredRow] = useState<FeedRow | null>(
    researchRows[0] ?? blogRows[0] ?? null
  );

  return (
    <section
      aria-labelledby="research-feed-heading"
      className="py-24 md:py-32 bg-[var(--surface)]"
    >
      <div className="page-frame flex flex-col gap-12 md:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <ChoreographedReveal className="lg:col-span-7 flex flex-col gap-3">
            <h2
              id="research-feed-heading"
              className="font-display text-[length:var(--step-head)] font-bold leading-[0.98] tracking-[-0.03em] text-[var(--ink)]"
            >
              {homepageData.researchFeed.heading}
            </h2>
            <p className="text-[length:var(--step-body)] text-[var(--ink)] max-w-[54ch]">
              {homepageData.researchFeed.subtitle}
            </p>
          </ChoreographedReveal>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-6">
            <Link
              href="/research"
              className="text-[length:var(--step-small)] font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent-brand)] hover:text-[var(--accent-brand)] transition-colors"
            >
              All research studies
            </Link>
            <Link
              href="/blog"
              className="text-[length:var(--step-small)] font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent-brand)] hover:text-[var(--accent-brand)] transition-colors"
            >
              All editorial guides ({posts.length})
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 columns: One-size editorial schedule */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <div className="sticky top-16 md:top-[72px] z-10 bg-[var(--surface)] py-3">
                <h3 className="text-[length:var(--step-lead)] font-medium text-[var(--accent-brand)]">
                  Original Research
                </h3>
              </div>
              <ul className="flex flex-col gap-2">
                {researchRows.map((row) => (
                  <FeedRowItem
                    key={row.href}
                    row={row}
                    isSelected={hoveredRow?.href === row.href}
                    onSelect={() => setHoveredRow(row)}
                  />
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <div className="sticky top-16 md:top-[72px] z-10 bg-[var(--surface)] py-3">
                <h3 className="text-[length:var(--step-lead)] font-medium text-[var(--accent-brand)]">
                  Editorial Blog & Field Guides
                </h3>
              </div>
              <ul className="flex flex-col gap-2">
                {blogRows.map((row) => (
                  <FeedRowItem
                    key={row.href}
                    row={row}
                    isSelected={hoveredRow?.href === row.href}
                    onSelect={() => setHoveredRow(row)}
                  />
                ))}
              </ul>
            </div>
          </div>

          {/* Right 5 columns: Sticky AI Visual Preview Card pinned cleanly on scroll */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              {hoveredRow && (
                <motion.div
                  key={hoveredRow.href}
                  initial={{ opacity: 0.35, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.3, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="bg-[var(--bg)] flex flex-col"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden">
                    <Image
                      src={hoveredRow.image}
                      alt={hoveredRow.imageAlt}
                      fill
                      sizes="40vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-7 flex flex-col gap-3">
                    <span className="text-[length:var(--step-small)] text-[var(--accent-brand)] tabular-nums">
                      {hoveredRow.category} · {hoveredRow.meta} · Updated{" "}
                      {hoveredRow.date}
                    </span>
                    <p className="font-display text-[length:var(--step-lead)] font-bold leading-snug text-[var(--ink)]">
                      {hoveredRow.title}
                    </p>
                    <Link
                      href={hoveredRow.href}
                      className="pt-2 text-[length:var(--step-small)] font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent-brand)] hover:text-[var(--accent-brand)] w-fit"
                    >
                      Read dossier
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeedRowItem({
  row,
  isSelected,
  onSelect,
}: {
  row: FeedRow;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <li className="relative">
      <Link
        href={row.href}
        onMouseEnter={onSelect}
        onFocus={onSelect}
        className={cn(
          "relative grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline px-5 py-4 transition-colors duration-200",
          isSelected
            ? "bg-[var(--bg)] text-[var(--ink)]"
            : "text-[var(--ink)]/90 hover:bg-[var(--bg)] hover:text-[var(--ink)]"
        )}
      >
        {isSelected && (
          <motion.span
            layoutId="feed-active-indicator"
            aria-hidden="true"
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="hidden sm:block absolute left-0 top-0 bottom-0 w-1 bg-[var(--accent-brand)]"
          />
        )}
        <span className="sm:col-span-8 text-[length:var(--step-body)] leading-[1.35] font-medium">
          {row.title}
        </span>
        <span className="sm:col-span-2 text-[14px] text-[var(--muted-ink)]">
          {row.category}
        </span>
        <span className="sm:col-span-2 sm:text-right text-[14px] tabular-nums text-[var(--muted-ink)]">
          {row.date}
        </span>
      </Link>
    </li>
  );
}
