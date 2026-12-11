"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface StickyStoryItem {
  id: string;
  shortLabel?: string;
  meta: string;
  metric: string;
  title: string;
  summary: string;
  bullets?: string[];
  image: string;
  imageAlt: string;
  href: string;
  ctaLabel: string;
}

interface StickyParallaxStoryProps {
  heading: string;
  intro?: string;
  headerLinkLabel?: string;
  headerLinkHref?: string;
  items: StickyStoryItem[];
  surface?: "bg" | "surface";
  mediaSide?: "left" | "right";
}

const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function StickyParallaxStory({
  heading,
  intro,
  headerLinkLabel,
  headerLinkHref,
  items,
  surface = "bg",
  mediaSide = "left",
}: StickyParallaxStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const nodes = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-story-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items.length]);

  const activeItem = items[activeIndex] ?? items[0];
  const cardBg = surface === "bg" ? "bg-[var(--surface)]" : "bg-[var(--bg)]";
  const activeCardBg = "bg-[var(--surface-raised)]";

  return (
    <section
      ref={sectionRef}
      aria-labelledby={`sticky-story-${heading.toLowerCase().replace(/\s+/g, "-")}`}
      className={cn(
        "py-24 md:py-32",
        surface === "surface" ? "bg-[var(--surface)]" : "bg-[var(--bg)]"
      )}
    >
      <div className="page-frame flex flex-col gap-12 md:gap-16">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <h2
              id={`sticky-story-${heading.toLowerCase().replace(/\s+/g, "-")}`}
              className="font-display font-bold text-[length:var(--step-head)] leading-[0.98] tracking-[-0.03em] text-[var(--ink)]"
            >
              {heading}
            </h2>
            {intro && (
              <p className="text-[length:var(--step-body)] text-[var(--ink)] max-w-[54ch] leading-relaxed">
                {intro}
              </p>
            )}
          </div>
          {headerLinkLabel && headerLinkHref && (
            <div className="lg:col-span-5 flex lg:justify-end">
              <Link
                href={headerLinkHref}
                className="text-[length:var(--step-small)] font-medium text-[var(--accent-brand)] underline underline-offset-4 hover:text-[var(--ink)] transition-colors"
              >
                {headerLinkLabel}
              </Link>
            </div>
          )}
        </div>

        {/* Equal-proportioned 50/50 Sticky Parallax Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Pinned AI Visual Stage (Desktop) with all images mounted for flicker-free crossfade */}
          <div
            className={cn(
              "hidden lg:flex flex-col gap-4 lg:sticky lg:top-24",
              mediaSide === "right" ? "lg:order-2" : "lg:order-1"
            )}
          >
            <div className="relative w-full h-[calc(100svh-190px)] min-h-[460px] max-h-[620px] overflow-clip bg-[var(--bg)]">
              {items.map((item, idx) => {
                const isOn = idx === activeIndex;
                return (
                  <div
                    key={item.id}
                    aria-hidden={!isOn}
                    className={cn(
                      "absolute inset-0 transition-opacity duration-500 ease-out",
                      isOn ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                    )}
                  >
                    <motion.div
                      style={prefersReduced ? undefined : { y: imageParallaxY }}
                      className={cn(
                        "absolute inset-x-0 -top-[7%] -bottom-[7%] will-change-transform transition-transform duration-700 ease-out",
                        isOn ? "scale-100" : "scale-[1.05]"
                      )}
                    >
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="48vw"
                        priority={idx === 0}
                        className="object-cover"
                      />
                    </motion.div>
                  </div>
                );
              })}

              {/* Flat neutral scrim strictly at bottom strip */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-[#161c1a]/88 z-20 pointer-events-none"
              />

              {activeItem && (
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-6 z-30">
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-[length:var(--step-small)] text-[var(--accent-brand)] tabular-nums">
                      {activeIndex + 1} of {items.length} · {activeItem.meta}
                    </span>
                    <p className="text-[length:var(--step-body)] font-medium text-[var(--ink)] truncate">
                      {activeItem.title}
                    </p>
                  </div>
                  <span className="shrink-0 bg-[var(--accent-brand)] text-[var(--accent-ink)] px-3 py-1 text-[length:var(--step-small)] font-semibold tabular-nums">
                    {activeItem.metric}
                  </span>
                </div>
              )}

              {/* Scroll-linked progress rail along bottom edge */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--bg)]/60 z-30"
              >
                <motion.div
                  style={{
                    scaleX: prefersReduced
                      ? (activeIndex + 1) / items.length
                      : scrollYProgress,
                  }}
                  className="h-full origin-left bg-[var(--accent-brand)]"
                />
              </div>
            </div>

            {/* Interactive chapter quick-jump rail */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                const label =
                  item.shortLabel ?? item.meta.split("·")[0]?.trim() ?? item.title;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      cardRefs.current[idx]?.scrollIntoView({
                        behavior: prefersReduced ? "auto" : "smooth",
                        block: "center",
                      });
                    }}
                    className={cn(
                      "min-h-[44px] px-3.5 py-2 text-left text-[14px] font-medium transition-colors truncate",
                      isActive
                        ? "bg-[var(--accent-brand)] text-[var(--accent-ink)]"
                        : "bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface-raised)]"
                    )}
                  >
                    {idx + 1}. {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrolling Story Cards Column */}
          <div
            className={cn(
              "flex flex-col gap-6 md:gap-8",
              mediaSide === "right" ? "lg:order-1" : "lg:order-2"
            )}
          >
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  data-story-index={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={cn(
                    "relative transition-colors duration-300 flex flex-col justify-between gap-6 p-6 md:p-9 lg:min-h-[46svh]",
                    isActive ? activeCardBg : cardBg
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`story-active-rail-${heading}`}
                      aria-hidden="true"
                      transition={{ duration: 0.3, ease: EXPO_EASE }}
                      className="hidden lg:block absolute left-0 top-0 bottom-0 w-1 bg-[var(--accent-brand)]"
                    />
                  )}

                  {/* Mobile/Tablet crisp AI visual inside each card */}
                  <div className="lg:hidden relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg)]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <span className="text-[length:var(--step-small)] font-medium text-[var(--accent-brand)]">
                        {item.meta}
                      </span>
                      <span className="text-[length:var(--step-small)] font-semibold tabular-nums text-[var(--ink)] bg-[var(--bg)] px-3 py-1">
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="font-display text-[length:var(--step-lead)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
                      <Link
                        href={item.href}
                        className="hover:text-[var(--accent-brand)] transition-colors"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="text-[length:var(--step-body)] leading-[1.6] text-[var(--ink)]">
                      {item.summary}
                    </p>

                    {item.bullets && item.bullets.length > 0 && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {item.bullets.slice(0, 4).map((bullet) => (
                          <li
                            key={bullet}
                            className="bg-[var(--bg)] px-4 py-3 text-[length:var(--step-body)] leading-snug text-[var(--ink)]"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-2">
                    <Link
                      href={item.href}
                      className="group/link inline-flex items-center gap-2 min-h-[44px] text-[length:var(--step-small)] font-medium text-[var(--ink)] underline underline-offset-4 decoration-[var(--accent-brand)] hover:text-[var(--accent-brand)] transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
