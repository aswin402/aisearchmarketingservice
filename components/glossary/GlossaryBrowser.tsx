"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { GlossaryTerm } from "@/data/glossary";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface GlossaryBrowserProps {
  terms: GlossaryTerm[];
}

export function GlossaryBrowser({ terms }: GlossaryBrowserProps) {
  const categories = [
    "All",
    "Optimization",
    "Technical",
    "Measurement",
    "Authority",
  ];
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((item) => {
      const catMatch = category === "All" || item.category === category;
      const textMatch =
        !q ||
        item.term.toLowerCase().includes(q) ||
        (item.acronym && item.acronym.toLowerCase().includes(q)) ||
        item.definition.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [terms, category, query]);

  return (
    <div className="flex flex-col gap-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "relative isolate min-h-[40px] px-3.5 py-1.5 rounded-[6px] border text-[13px] font-medium transition-colors",
                  active
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                    : "border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-graphite)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="glossary-cat-pill"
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
          <label htmlFor="glossary-search" className="sr-only">
            Search AI search glossary
          </label>
          <Input
            id="glossary-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search term (GEO, RAG, llms.txt, Share of Model)..."
            className="h-11 rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-mist)] text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-steel)] focus-visible:ring-2 focus-visible:ring-[var(--color-ember)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
        {filtered.map((item) => (
          <article
            key={item.slug}
            id={item.slug}
            className="h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 md:p-7 flex flex-col justify-between gap-5 scroll-mt-28"
          >
            <div className="flex flex-col gap-3.5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                  {item.term}
                  {item.acronym ? ` (${item.acronym})` : ""}
                </h2>
                <span className="shrink-0 rounded-[6px] bg-[var(--color-fog)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--color-ink)]">
                  {item.category}
                </span>
              </div>

              <p className="text-[15px] leading-[1.58] text-[var(--color-graphite)]">
                {item.definition}
              </p>
            </div>

            <div className="rounded-[12px] bg-[var(--color-fog)] p-4 flex flex-col gap-2 text-[13.5px]">
              <p className="text-[var(--color-ink)] leading-[1.5]">
                <strong className="font-semibold text-[var(--color-ink)]">
                  Why it matters:
                </strong>{" "}
                {item.whyItMatters}
              </p>
              <p className="text-[var(--color-graphite)] leading-[1.5]">
                <strong className="text-[var(--color-ink)] font-semibold">
                  In practice:
                </strong>{" "}
                {item.example}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
