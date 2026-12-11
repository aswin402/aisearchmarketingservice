"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { homepageData } from "@/data/homepage";
import { ChoreographedReveal } from "@/components/motion/ScrollPrimitives";
import { cn } from "@/lib/utils";

const BASE_GROW = [5, 2.2, 3, 2.2];

export function UnequalShowcaseBand() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      aria-labelledby="showcase-heading"
      className="py-20 md:py-28 bg-[var(--bg)]"
    >
      <div className="page-frame mb-10 md:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <ChoreographedReveal>
          <h2
            id="showcase-heading"
            className="font-display text-[length:var(--step-head)] font-bold leading-[1.0] tracking-[-0.03em] text-[var(--ink)]"
          >
            {homepageData.showcase.heading}
          </h2>
        </ChoreographedReveal>
        <p className="text-[length:var(--step-small)] text-[var(--muted-ink)] max-w-[44ch]">
          {homepageData.showcase.caption}
        </p>
      </div>

      {/* Desktop lg+: Edge-to-edge 4-panel interactive AI hardware flex band */}
      <div className="hidden lg:flex w-full h-[64svh] min-h-[460px] max-h-[680px] gap-0 overflow-hidden bg-[var(--surface)]">
        {homepageData.showcase.panels.map((panel, index) => {
          const isHovered = hoveredIdx === index;
          const growValue =
            hoveredIdx === null ? BASE_GROW[index] : isHovered ? 6 : 1.8;

          return (
            <Link
              key={panel.title}
              href={panel.href}
              onMouseEnter={() => setHoveredIdx(index)}
              onMouseLeave={() => setHoveredIdx(null)}
              onFocus={() => setHoveredIdx(index)}
              onBlur={() => setHoveredIdx(null)}
              style={{
                flexGrow: growValue,
                flexBasis: 0,
                transition: "flex-grow 520ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="group relative h-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-brand)]"
            >
              <Image
                src={panel.image}
                alt={panel.imageAlt}
                fill
                sizes="(max-width: 1200px) 40vw, 35vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#161c1a]/42 transition-opacity duration-300 group-hover:bg-[#161c1a]/25"
              />
              <div className="absolute top-6 left-6 right-6 flex flex-col gap-2">
                <span className="font-display text-[length:var(--step-lead)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
                  {panel.title}
                </span>
                <span
                  className={cn(
                    "text-[length:var(--step-small)] leading-snug text-[var(--ink)] max-w-[28ch] transition-opacity duration-300",
                    index === 0 || isHovered ? "opacity-100" : "opacity-0"
                  )}
                >
                  {panel.subtitle}
                </span>
              </div>
              <div className="absolute bottom-6 left-6">
                <span className="inline-block bg-[var(--bg)]/90 text-[var(--ink)] px-4 py-2 text-[14px] font-medium group-hover:bg-[var(--accent-brand)] group-hover:text-[var(--accent-ink)] transition-colors">
                  Explore capability
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Tablet & Mobile (< lg): Balanced equal-height 2x2 grid with crisp AI imagery */}
      <div className="grid lg:hidden grid-cols-1 sm:grid-cols-2 gap-3 page-frame">
        {homepageData.showcase.panels.map((panel) => (
          <Link
            key={panel.title}
            href={panel.href}
            className="group relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface)]"
          >
            <Image
              src={panel.image}
              alt={panel.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#161c1a]/50"
            />
            <div className="absolute inset-0 p-6 flex flex-col justify-between">
              <div className="flex flex-col gap-1.5">
                <span className="font-display text-[length:var(--step-lead)] font-bold leading-tight text-[var(--ink)]">
                  {panel.title}
                </span>
                <span className="text-[length:var(--step-small)] text-[var(--ink)]/90 max-w-[30ch]">
                  {panel.subtitle}
                </span>
              </div>
              <span className="w-fit bg-[var(--bg)]/90 text-[var(--ink)] px-3.5 py-1.5 text-[14px] font-medium">
                Explore capability
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
