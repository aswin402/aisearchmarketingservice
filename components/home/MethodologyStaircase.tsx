"use client";

import React from "react";
import { homepageData } from "@/data/homepage";
import { ChoreographedReveal } from "@/components/motion/ScrollPrimitives";
import { cn } from "@/lib/utils";

const STAIR_OFFSETS = [
  "lg:col-start-1 lg:col-span-8",
  "lg:col-start-3 lg:col-span-8",
  "lg:col-start-5 lg:col-span-8",
  "lg:col-start-7 lg:col-span-6",
];

const MOBILE_INDENTS = ["ml-0", "ml-[4vw]", "ml-[8vw]", "ml-[12vw]"];

export function MethodologyStaircase() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="py-24 md:py-32 bg-[var(--bg)]"
    >
      <div className="page-frame">
        <ol className="flex flex-col gap-10 md:gap-14">
          {homepageData.howItWorks.stages.map((stage, index) => {
            const isFirst = index === 0;
            const isFinal = index === homepageData.howItWorks.stages.length - 1;
            const HeadingTag = isFirst ? "h2" : "p";

            return (
              <li
                key={stage.clause}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                <ChoreographedReveal
                  delay={index * 0.07}
                  className={cn(
                    "flex flex-col gap-3",
                    MOBILE_INDENTS[index] ?? "ml-0",
                    "lg:ml-0",
                    STAIR_OFFSETS[index] ?? "lg:col-start-1 lg:col-span-8"
                  )}
                >
                  <HeadingTag
                    id={isFirst ? "how-it-works-heading" : undefined}
                    className={cn(
                      "font-display font-bold leading-[1.02] tracking-[-0.03em] text-[length:var(--step-head)]",
                      isFinal
                        ? "text-[var(--accent-brand)]"
                        : "text-[var(--ink)]"
                    )}
                  >
                    {stage.clause}
                  </HeadingTag>
                  <p className="text-[length:var(--step-body)] leading-[1.55] text-[var(--ink)] max-w-[38ch]">
                    {stage.detail}
                  </p>
                </ChoreographedReveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
