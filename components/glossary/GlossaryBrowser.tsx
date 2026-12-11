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
    <div className="flex flex-col gap-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "relative isolate min-h-[44px] px-4 py-2 text-[14px] font-medium transition-colors",
                  active
                    ? "bg-[var(--accent-brand)] text-[var(--accent-ink)]"
                    : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-raised)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="glossary-cat-pill"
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
          <label htmlFor="glossary-search" className="sr-only">
            Search AI search glossary
          </label>
          <Input
            id="glossary-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search term (GEO, RAG, llms.txt, Share of Model)..."
            className="h-11 rounded-none bg-[var(--surface)] border-0 text-[var(--ink)] placeholder:text-[var(--muted-ink)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {filtered.map((item) => (
          <article
            key={item.slug}
            id={item.slug}
            className="h-full bg-[var(--surface)] p-7 md:p-8 flex flex-col justify-between gap-5 scroll-mt-28"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
                  {item.term}
                  {item.acronym ? ` (${item.acronym})` : ""}
                </h2>
                <span className="shrink-0 text-[14px] text-[var(--accent-brand)] font-medium">
                  {item.category}
                </span>
              </div>

              <p className="text-[length:var(--step-body)] leading-[1.6] text-[var(--ink)]">
                {item.definition}
              </p>
            </div>

            <div className="bg-[var(--bg)] p-5 flex flex-col gap-2 text-[length:var(--step-small)]">
              <p className="text-[var(--ink)] leading-relaxed">
                <strong className="text-[var(--accent-brand)] font-semibold">
                  Why it matters:
                </strong>{" "}
                {item.whyItMatters}
              </p>
              <p className="text-[var(--muted-ink)] leading-relaxed">
                <strong className="text-[var(--ink)] font-medium">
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
