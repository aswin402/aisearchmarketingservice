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

  return (
    <section
      aria-labelledby="faq-section-heading"
      className={cn(
        "py-24 md:py-36",
        surface === "surface" ? "bg-[var(--surface)]" : "bg-[var(--bg)]"
      )}
    >
      <div className="page-frame flex flex-col gap-12 md:gap-20">
        <ChoreographedReveal>
          <h2
            id="faq-section-heading"
            className="font-display font-bold leading-[0.98] tracking-[-0.03em] text-[var(--ink)] text-[clamp(2.2rem,5vw,4.5rem)] max-w-[14ch]"
          >
            {heading}
          </h2>
        </ChoreographedReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-start-5 lg:col-span-8 flex flex-col gap-5">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={item.question}
                  className={cn(
                    "transition-colors duration-200",
                    isOpen
                      ? surface === "surface"
                        ? "bg-[var(--bg)] p-6"
                        : "bg-[var(--surface)] p-6"
                      : "py-2 px-1"
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-start justify-between gap-6 text-left group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-brand)]"
                    >
                      <span className="text-[19px] md:text-[22px] font-normal leading-[1.35] text-[var(--ink)] group-hover:text-[var(--accent-brand)] transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-6 shrink-0 mt-1 text-[var(--ink)] transition-transform duration-300",
                          isOpen && "rotate-180 text-[var(--accent-brand)]"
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
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 text-[length:var(--step-body)] leading-[1.6] text-[var(--ink)] max-w-[52ch]">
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
      </div>
    </section>
  );
}
