"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homepageData } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function OneWordCtaBand() {
  return (
    <section
      aria-label="Audit Call to Action"
      className="py-16 md:py-20 bg-[var(--color-paper)]"
    >
      <div className="page-frame">
        <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-[54ch]">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Start With Real Prompt Telemetry
            </span>
            <h2 className="type-heading-lg text-[var(--color-ink)]">
              {homepageData.ctaBand.sentence}
            </h2>
            <p className="text-[15.5px] leading-[1.55] text-[var(--color-graphite)]">
              250 commercial buyer prompts tested across ChatGPT Search, Perplexity, Google AI Overviews, Claude, and Gemini — delivered with an engineering-ready 90-day remediation roadmap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              asChild
              className="h-12 px-6 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[15px] hover:bg-[#e04f00] transition-colors"
            >
              <Link href={homepageData.ctaBand.href}>
                <span>Run AI Visibility Audit</span>
                <ArrowRight className="size-4 ml-1.5" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 px-5 rounded-[12px] border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-ink)] font-semibold text-[15px] hover:bg-[var(--color-fog)] transition-colors"
            >
              <Link href="/contact">Book scoping call</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
