"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { homepageData } from "@/data/homepage";
import { siteConfig } from "@/data/site";
import {
  ChoreographedReveal,
  InkFillStatement,
} from "@/components/motion/ScrollPrimitives";

const ENGINE_DETAILS: Record<string, string> = {
  chatgpt:
    "Live web retrieval paired with third-party reviews, transparent pricing tables, and OAI-SearchBot access.",
  aio: "Query fan-out synthesis drawing from answer-first H2 passages, clean SSR HTML, and linked entity graphs.",
  perplexity:
    "Numbered inline footnotes prioritizing dated primary benchmarks, clean HTML tables, and PerplexityBot reach.",
  claude:
    "Contextual citation synthesis rewarding neutral trade-off disclosures, transparent methods, and named authors.",
  gemini:
    "Grounded source cards powered by unified Organization schema, sameAs profiles, and structured product specs.",
};

export function IntroThesis() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end end"],
  });

  const rightOffsetY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="intro-thesis-heading"
      className="py-24 md:py-32 bg-[var(--bg)]"
    >
      {/* Equal 50/50 Split: Sticky Left Thesis + Scrolling Right 5-Engine Parallax Stack */}
      <div className="page-frame grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        <div className="lg:sticky lg:top-28 flex flex-col gap-6 bg-[var(--surface)] p-7 md:p-10">
          <ChoreographedReveal>
            <h2
              id="intro-thesis-heading"
              className="font-display text-[length:var(--step-head)] font-bold leading-[0.98] tracking-[-0.03em] text-[var(--ink)] max-w-[14ch]"
            >
              {homepageData.intro.heading}
            </h2>
          </ChoreographedReveal>

          <InkFillStatement
            text={homepageData.intro.leadParagraph}
            className="max-w-[38ch]"
          />

          <div className="flex flex-col gap-4 max-w-[52ch]">
            {homepageData.intro.bodyParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[length:var(--step-body)] leading-[1.6] text-[var(--ink)]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Scroll-linked thesis reading progress bar */}
          <div className="pt-2 flex flex-col gap-4">
            <div
              aria-hidden="true"
              className="w-full h-[3px] bg-[var(--bg)] overflow-hidden"
            >
              <motion.div
                style={{
                  scaleX: prefersReduced ? 1 : scrollYProgress,
                }}
                className="h-full origin-left bg-[var(--accent-brand)]"
              />
            </div>

            <Link
              href={homepageData.intro.linkHref}
              className="inline-block w-fit text-[length:var(--step-body)] font-medium text-[var(--ink)] underline underline-offset-[6px] decoration-[var(--accent-brand)] decoration-2 hover:text-[var(--accent-brand)] transition-colors"
            >
              {homepageData.intro.linkLabel}
            </Link>
          </div>
        </div>

        {/* Right scrolling 5-engine telemetry stack with subtle scroll parallax */}
        <motion.div
          style={prefersReduced ? undefined : { y: rightOffsetY }}
          className="flex flex-col gap-4 will-change-transform"
        >
          <div className="bg-[var(--surface)] p-7 md:p-8 flex flex-col gap-2">
            <h3 className="font-display text-[length:var(--step-lead)] font-bold tracking-[-0.02em] text-[var(--ink)]">
              Five retrieval engines tracked
            </h3>
            <p className="text-[length:var(--step-body)] text-[var(--ink)] leading-relaxed">
              Every program audits crawl health, passage extraction, and explicit citation share across the full live discovery stack.
            </p>
          </div>

          {siteConfig.aiEngines.map((engine) => (
            <div
              key={engine.id}
              className="bg-[var(--surface)] p-6 md:p-7 flex flex-col gap-3 transition-colors duration-200 hover:bg-[var(--surface-raised)]"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <span className="font-display text-[length:var(--step-lead)] font-bold text-[var(--ink)]">
                  {engine.name}
                </span>
                <span className="tabular-nums text-[length:var(--step-small)] font-semibold bg-[var(--bg)] text-[var(--accent-brand)] px-3 py-1">
                  {Math.round(engine.shareWeight * 100)}% panel weight
                </span>
              </div>

              <p className="text-[length:var(--step-body)] text-[var(--ink)] leading-relaxed">
                {ENGINE_DETAILS[engine.id]}
              </p>

              <span className="text-[length:var(--step-small)] text-[var(--muted-ink)]">
                Primary crawler: {engine.crawler}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
