"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChoreographedReveal } from "@/components/motion/ScrollPrimitives";

export interface FaqEntry {
  question: string;
  answer: string;
}

interface EditorialFaqProps {
  heading: string;
  items: FaqEntry[];
  surface?: "bg" | "surface";
}

export function EditorialFaq({
  heading,
  items,
  surface = "bg",
}: EditorialFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isFog = surface === "surface";

  return (
    <section
      aria-labelledby="faq-section-heading"
      className={cn(
        "py-16 md:py-20",
        isFog ? "bg-[var(--color-fog)]" : "bg-[var(--color-paper)]"
      )}
    >
      <div className="page-frame grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <ChoreographedReveal className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-3">
          <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
            <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
            FAQ
          </span>
          <h2
            id="faq-section-heading"
            className="type-heading-lg text-[var(--color-ink)]"
          >
            {heading}
          </h2>
          <p className="text-[15px] leading-[1.5] text-[var(--color-graphite)]">
            Straight answers on technical crawl governance, timelines, and multi-engine Share of Model reporting.
          </p>
        </ChoreographedReveal>

        <div className="lg:col-span-8 flex flex-col gap-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className={cn(
                  "rounded-[12px] border transition-colors duration-200 bg-[var(--color-paper)]",
                  isOpen
                    ? "border-[var(--color-ink)]"
                    : "border-[var(--color-mist)]"
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full p-5 md:p-6 flex items-start justify-between gap-4 text-left group focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-ember)] rounded-[12px]"
                  >
                    <span className="text-[16px] md:text-[17px] font-semibold leading-[1.38] tracking-[-0.01em] text-[var(--color-ink)] group-hover:text-[var(--color-ember)] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-5 shrink-0 mt-0.5 text-[var(--color-steel)] transition-transform duration-300",
                        isOpen && "rotate-180 text-[var(--color-ember)]"
                      )}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        duration: 0.26,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 md:px-6 pb-6 text-[15px] leading-[1.6] text-[var(--color-graphite)] max-w-[60ch]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
