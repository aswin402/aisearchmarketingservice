"use client";

import React from "react";
import Link from "next/link";
import { homepageData } from "@/data/homepage";

export function OneWordCtaBand() {
  return (
    <section aria-label="Audit Call to Action">
      <Link
        href={homepageData.ctaBand.href}
        className="group relative flex flex-col justify-between gap-10 md:gap-14 w-full bg-[var(--accent-brand)] text-[var(--accent-ink)] hover:bg-[var(--bg)] hover:text-[var(--accent-brand)] focus-visible:bg-[var(--bg)] focus-visible:text-[var(--accent-brand)] transition-colors duration-200 overflow-hidden py-12 md:py-16"
      >
        <div className="page-frame grid grid-cols-1 md:grid-cols-12 items-start gap-6">
          <p className="md:col-span-5 text-[length:var(--step-lead)] font-medium leading-[1.3] max-w-[28ch]">
            {homepageData.ctaBand.sentence}
          </p>
          <p className="md:col-span-5 text-[length:var(--step-body)] opacity-85 tabular-nums">
            250 commercial prompts across ChatGPT Search, Perplexity, AI Overviews, Claude, and Gemini, delivered with an engineering-ready 90-day roadmap.
          </p>
          <div className="md:col-span-2 flex md:justify-end">
            <svg
              aria-hidden="true"
              viewBox="0 0 48 48"
              className="size-10 md:size-12 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
            >
              <path d="M12 36L36 12" />
              <path d="M16 12H36V32" />
            </svg>
          </div>
        </div>

        <div className="page-frame">
          <span className="block font-display font-extrabold leading-[0.82] tracking-[-0.045em] text-[clamp(4.8rem,22vw,16.5rem)] uppercase">
            {homepageData.ctaBand.word}
          </span>
        </div>
      </Link>
    </section>
  );
}
