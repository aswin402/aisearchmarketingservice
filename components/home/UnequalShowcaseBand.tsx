"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { homepageData } from "@/data/homepage";
import { GsapRevealGroup } from "@/components/motion/GsapScrollEffects";
import { cn } from "@/lib/utils";

export function UnequalShowcaseBand() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  return (
    <section
      aria-labelledby="showcase-heading"
      className="py-16 md:py-20 bg-[var(--color-paper)]"
    >
      <div className="page-frame flex flex-col gap-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Core Disciplines
            </span>
            <h2
              id="showcase-heading"
              className="type-heading-lg text-[var(--color-ink)]"
            >
              {homepageData.showcase.heading}
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15px] leading-[1.5] text-[var(--color-graphite)] max-w-[46ch] lg:justify-self-end">
            {homepageData.showcase.caption}
          </p>
        </div>

        {/* Brex Feature Category Cards: Equal-height 4-column grid, 12px radius, product visual anchored cleanly at bottom */}
        <GsapRevealGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {homepageData.showcase.panels.map((panel, index) => {
            const isSelected = selectedIdx === index;
            return (
              <Link
                key={panel.title}
                href={panel.href}
                data-gsap-item
                onMouseEnter={() => setSelectedIdx(index)}
                onFocus={() => setSelectedIdx(index)}
                className={cn(
                  "group h-full rounded-[12px] border bg-[var(--color-fog)] p-6 flex flex-col justify-between gap-6 transition-colors duration-200",
                  isSelected
                    ? "border-[var(--color-ink)] bg-[var(--color-paper)]"
                    : "border-[var(--color-mist)] hover:border-[var(--color-ink)] hover:bg-[var(--color-paper)]"
                )}
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-semibold tabular-nums text-[var(--color-pewter)]">
                      0{index + 1}
                    </span>
                    <ArrowUpRight
                      className={cn(
                        "size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
                        isSelected
                          ? "text-[var(--color-ember)]"
                          : "text-[var(--color-steel)] group-hover:text-[var(--color-ember)]"
                      )}
                    />
                  </div>

                  <h3
                    className={cn(
                      "text-[20px] font-semibold leading-[1.25] tracking-[-0.015em] transition-colors",
                      isSelected
                        ? "text-[var(--color-ember)]"
                        : "text-[var(--color-ink)] group-hover:text-[var(--color-ember)]"
                    )}
                  >
                    {panel.title}
                  </h3>

                  <p className="text-[14px] leading-[1.48] text-[var(--color-graphite)]">
                    {panel.subtitle}
                  </p>
                </div>

                {/* High-key product image anchored flush at bottom within 12px card geometry */}
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[8px] border border-[var(--color-mist)]/60 bg-[var(--color-paper)]">
                  <Image
                    src={panel.image}
                    alt={panel.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </Link>
            );
          })}
        </GsapRevealGroup>
      </div>
    </section>
  );
}
