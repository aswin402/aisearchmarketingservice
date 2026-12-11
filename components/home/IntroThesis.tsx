"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { homepageData } from "@/data/homepage";
import { siteConfig } from "@/data/site";
import { InkFillStatement } from "@/components/motion/ScrollPrimitives";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ENGINE_DETAILS: Record<string, string> = {
  chatgpt:
    "Live web retrieval paired with third-party reviews, transparent pricing tables, and verified OAI-SearchBot access.",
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
  const stackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end end"],
  });

  useGSAP(
    () => {
      const root = sectionRef.current;
      const stack = stackRef.current;
      if (!root || !stack) return;

      const cards = stack.querySelectorAll<HTMLElement>("[data-engine-card]");
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.68,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: stack,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="intro-thesis-heading"
      className="py-16 md:py-20 bg-[var(--color-paper)]"
    >
      {/* Equal 50/50 Split: Sticky Left Thesis + Scrolling Right 5-Engine Architecture Stack */}
      <div className="page-frame grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
        <div className="lg:sticky lg:top-28 flex flex-col gap-6 rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-6 md:p-8">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Why Search Shifted
            </span>
            <h2
              id="intro-thesis-heading"
              className="type-heading-lg text-[var(--color-ink)] max-w-[14ch]"
            >
              {homepageData.intro.heading}
            </h2>
          </div>

          <InkFillStatement
            text={homepageData.intro.leadParagraph}
            className="max-w-[40ch] font-medium"
          />

          <div className="flex flex-col gap-3.5 max-w-[56ch]">
            {homepageData.intro.bodyParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[15px] leading-[1.58] text-[var(--color-graphite)]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Scroll-linked reading progress hairline */}
          <div className="pt-2 flex flex-col gap-4">
            <div
              aria-hidden="true"
              className="w-full h-[2px] rounded-full bg-[var(--color-mist)]/50 overflow-hidden"
            >
              <motion.div
                style={{
                  scaleX: prefersReduced ? 1 : scrollYProgress,
                }}
                className="h-full origin-left bg-[var(--color-ember)]"
              />
            </div>

            <Link
              href={homepageData.intro.linkHref}
              className="group inline-flex items-center gap-1.5 w-fit text-[14px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] transition-colors"
            >
              <span>{homepageData.intro.linkLabel}</span>
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Right scrolling 5-engine architecture stack */}
        <div ref={stackRef} className="flex flex-col gap-4">
          <div
            data-engine-card
            className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col gap-1.5"
          >
            <h3 className="type-heading-sm text-[var(--color-ink)]">
              Five retrieval engines tracked
            </h3>
            <p className="text-[14px] text-[var(--color-graphite)] leading-[1.5]">
              Every program audits crawl health, passage extraction, and explicit citation share across the live discovery stack.
            </p>
          </div>

          {siteConfig.aiEngines.map((engine) => (
            <div
              key={engine.id}
              data-engine-card
              className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col gap-2.5 transition-colors duration-200 hover:border-[var(--color-ink)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[18px] font-semibold tracking-[-0.015em] text-[var(--color-ink)]">
                  {engine.name}
                </span>
                <span className="tabular-nums rounded-[6px] bg-[var(--color-fog)] border border-[var(--color-mist)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--color-ink)]">
                  {Math.round(engine.shareWeight * 100)}% panel weight
                </span>
              </div>

              <p className="text-[14.5px] text-[var(--color-graphite)] leading-[1.5]">
                {ENGINE_DETAILS[engine.id]}
              </p>

              <span className="text-[12px] font-medium text-[var(--color-pewter)]">
                Primary crawler:{" "}
                <strong className="font-semibold text-[var(--color-ink)]">
                  {engine.crawler}
                </strong>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
