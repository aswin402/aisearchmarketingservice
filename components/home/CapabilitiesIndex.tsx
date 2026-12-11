"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { homepageData } from "@/data/homepage";
import { ChoreographedReveal } from "@/components/motion/ScrollPrimitives";
import { cn } from "@/lib/utils";

export function CapabilitiesIndex() {
  const [activeItem, setActiveItem] = useState<{
    name: string;
    note: string;
  } | null>(null);

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="py-24 md:py-40 bg-[var(--surface)]"
    >
      <div className="page-frame flex flex-col gap-16 md:gap-24">
        <ChoreographedReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2
            id="capabilities-heading"
            className="font-display text-[clamp(1.65rem,2.4vw,2.15rem)] font-bold tracking-[-0.02em] text-[var(--ink)]"
          >
            {homepageData.capabilities.heading}
          </h2>
          <Link
            href="/services"
            className="text-[15px] font-medium text-[var(--accent-brand)] underline underline-offset-4 hover:text-[var(--ink)] transition-colors"
          >
            View all six service architectures
          </Link>
        </ChoreographedReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Columns 1–9: Three one-size typographic columns */}
          {homepageData.capabilities.groups.map((group) => (
            <div
              key={group.title}
              className="md:col-span-3 flex flex-col gap-5"
            >
              <h3 className="text-[17px] font-semibold text-[var(--ink)]">
                {group.title}
              </h3>

              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => {
                  const isActive = activeItem?.name === item.name;
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        onMouseEnter={() =>
                          setActiveItem({ name: item.name, note: item.note })
                        }
                        onFocus={() =>
                          setActiveItem({ name: item.name, note: item.note })
                        }
                        className={cn(
                          "block text-[17px] leading-[1.35] transition-colors duration-200",
                          isActive
                            ? "text-[var(--ink)]"
                            : "text-[var(--muted-ink)] hover:text-[var(--ink)]"
                        )}
                      >
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <p className="md:hidden text-[15px] leading-relaxed text-[var(--muted-ink)] pt-2">
                {group.mobileSummary}
              </p>
            </div>
          ))}

          {/* Columns 10–12: Dedicated fixed annotation slot on desktop */}
          <div className="hidden md:flex md:col-span-3 flex-col gap-3 bg-[var(--bg)] p-6 min-h-[210px] justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem?.name ?? "default"}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-2.5"
              >
                <p className="text-[15px] font-semibold text-[var(--accent-brand)]">
                  {activeItem?.name ?? "Scope note"}
                </p>
                <p className="text-[16px] leading-[1.5] text-[var(--ink)]">
                  {activeItem?.note ?? homepageData.capabilities.defaultNote}
                </p>
              </motion.div>
            </AnimatePresence>
            <p className="text-[13px] text-[var(--muted-ink)]">
              Click any discipline to inspect full deliverables and JSON-LD architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
