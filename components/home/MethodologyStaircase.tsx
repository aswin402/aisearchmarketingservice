"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { homepageData } from "@/data/homepage";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function MethodologyStaircase() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      const line = progressLineRef.current;
      if (!root) return;

      const cards = root.querySelectorAll<HTMLElement>("[data-method-step]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top 72%",
                end: "bottom 65%",
                scrub: 0.5,
              },
            }
          );
        }

        gsap.fromTo(
          cards,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: root,
              start: "top 80%",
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
      aria-labelledby="how-it-works-heading"
      className="py-16 md:py-20 bg-[var(--color-paper)]"
    >
      <div className="page-frame flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-[54ch]">
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
            <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
            Operating Cadence
          </span>
          <h2
            id="how-it-works-heading"
            className="type-heading-lg text-[var(--color-ink)]"
          >
            {homepageData.howItWorks.heading}
          </h2>
        </div>

        {/* GSAP-scrubbed progress bar across 4 equal-height precision cards */}
        <div className="hidden lg:block relative h-[2px] w-full bg-[var(--color-fog)] overflow-hidden">
          <div
            ref={progressLineRef}
            className="h-full w-full origin-left bg-[var(--color-ember)] will-change-transform"
          />
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {homepageData.howItWorks.stages.map((stage, index) => {
            const isFinal = index === homepageData.howItWorks.stages.length - 1;
            return (
              <li
                key={stage.clause}
                data-method-step
                className={cn(
                  "h-full rounded-[12px] border p-6 flex flex-col justify-between gap-6 transition-colors",
                  isFinal
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                    : "border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-ink)]"
                )}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "rounded-[6px] px-2.5 py-0.5 text-[12px] font-semibold tabular-nums",
                        isFinal
                          ? "bg-[var(--color-ember)] text-[var(--color-paper)]"
                          : "bg-[var(--color-fog)] text-[var(--color-ink)]"
                      )}
                    >
                      Stage 0{index + 1}
                    </span>
                    <span
                      className={cn(
                        "size-2 rounded-full",
                        isFinal
                          ? "bg-[var(--color-ember)]"
                          : "bg-[var(--color-mist)]"
                      )}
                    />
                  </div>

                  <h3
                    className={cn(
                      "text-[20px] font-semibold leading-[1.25] tracking-[-0.015em]",
                      isFinal
                        ? "text-[var(--color-paper)]"
                        : "text-[var(--color-ink)]"
                    )}
                  >
                    {stage.clause}
                  </h3>
                </div>

                <p
                  className={cn(
                    "text-[14.5px] leading-[1.55]",
                    isFinal
                      ? "text-[#b9bbc6]"
                      : "text-[var(--color-graphite)]"
                  )}
                >
                  {stage.detail}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
