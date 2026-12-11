"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { homepageData } from "@/data/homepage";
import { GsapRevealGroup } from "@/components/motion/GsapScrollEffects";
import { cn } from "@/lib/utils";

export function CapabilitiesIndex() {
  const [activeItem, setActiveItem] = useState<{
    name: string;
    note: string;
    href: string;
  }>({
    name: homepageData.capabilities.groups[0].items[0].name,
    note: homepageData.capabilities.groups[0].items[0].note,
    href: homepageData.capabilities.groups[0].items[0].href,
  });

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="py-16 md:py-20 bg-[var(--color-fog)]"
    >
      <div className="page-frame flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Full Capability Matrix
            </span>
            <h2
              id="capabilities-heading"
              className="type-heading-lg text-[var(--color-ink)]"
            >
              {homepageData.capabilities.heading}
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] transition-colors"
          >
            <span>View all six service architectures</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <GsapRevealGroup className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* Columns 1–9: Three equal Paper cards */}
          {homepageData.capabilities.groups.map((group) => (
            <div
              key={group.title}
              data-gsap-item
              className="md:col-span-3 rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col gap-4"
            >
              <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--color-ink)] pb-3 border-b border-[var(--color-fog)]">
                {group.title}
              </h3>

              <ul className="flex flex-col gap-1.5">
                {group.items.map((item) => {
                  const isActive = activeItem.name === item.name;
                  return (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        onMouseEnter={() =>
                          setActiveItem({
                            name: item.name,
                            note: item.note,
                            href: item.href,
                          })
                        }
                        onFocus={() =>
                          setActiveItem({
                            name: item.name,
                            note: item.note,
                            href: item.href,
                          })
                        }
                        className={cn(
                          "flex items-center gap-2 rounded-[6px] px-2.5 py-1.5 text-[14px] leading-[1.35] transition-colors duration-150",
                          isActive
                            ? "bg-[var(--color-fog)] font-semibold text-[var(--color-ink)]"
                            : "text-[var(--color-graphite)] hover:bg-[var(--color-fog)]/70 hover:text-[var(--color-ink)]"
                        )}
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full shrink-0 transition-colors",
                            isActive
                              ? "bg-[var(--color-ember)]"
                              : "bg-transparent"
                          )}
                        />
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Columns 10–12: Dedicated live specification inspector */}
          <div
            data-gsap-item
            className="hidden md:flex md:col-span-3 flex-col justify-between gap-4 rounded-[12px] border border-[var(--color-ink)] bg-[var(--color-paper)] p-6"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col gap-3"
              >
                <span className="w-fit rounded-[6px] bg-[var(--color-fog)] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
                  Deliverable Scope
                </span>
                <p className="text-[17px] font-semibold tracking-[-0.015em] text-[var(--color-ink)] leading-snug">
                  {activeItem.name}
                </p>
                <p className="text-[14.5px] leading-[1.55] text-[var(--color-graphite)]">
                  {activeItem.note}
                </p>
              </motion.div>
            </AnimatePresence>

            <Link
              href={activeItem.href}
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] transition-colors pt-4 border-t border-[var(--color-fog)]"
            >
              <span>Inspect specification</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </GsapRevealGroup>
      </div>
    </section>
  );
}
