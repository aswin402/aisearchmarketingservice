"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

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
  surface = "surface",
  mediaSide = "left",
}: StickyParallaxStoryProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageMediaRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageMediaRef.current;
      if (!section || !stage) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          stage,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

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
  const isFogSection = surface === "surface";

  return (
    <section
      ref={sectionRef}
      aria-labelledby={`sticky-story-${heading.toLowerCase().replace(/\s+/g, "-")}`}
      className={cn(
        "py-16 md:py-20",
        isFogSection ? "bg-[var(--color-fog)]" : "bg-[var(--color-paper)]"
      )}
    >
      <div className="page-frame flex flex-col gap-10 md:gap-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <h2
              id={`sticky-story-${heading.toLowerCase().replace(/\s+/g, "-")}`}
              className="type-heading-lg text-[var(--color-ink)]"
            >
              {heading}
            </h2>
            {intro && (
              <p className="text-[16px] text-[var(--color-graphite)] max-w-[58ch] leading-[1.5]">
                {intro}
              </p>
            )}
          </div>
          {headerLinkLabel && headerLinkHref && (
            <div className="lg:col-span-5 flex lg:justify-end">
              <Link
                href={headerLinkHref}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] transition-colors"
              >
                <span>{headerLinkLabel}</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          )}
        </div>

        {/* Equal-proportioned 50/50 Sticky Parallax Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
          {/* Pinned AI Visual Stage (Desktop) with all images mounted for flicker-free crossfade */}
          <div
            className={cn(
              "hidden lg:flex flex-col gap-3 lg:sticky lg:top-28",
              mediaSide === "right" ? "lg:order-2" : "lg:order-1"
            )}
          >
            <div className="relative w-full h-[calc(100svh-220px)] min-h-[440px] max-h-[560px] overflow-hidden rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)]">
              <div
                ref={stageMediaRef}
                className="absolute inset-x-0 -top-[7%] -bottom-[7%] will-change-transform"
              >
                {items.map((item, idx) => {
                  const isOn = idx === activeIndex;
                  return (
                    <div
                      key={item.id}
                      aria-hidden={!isOn}
                      className={cn(
                        "absolute inset-0 transition-all duration-500 ease-out",
                        isOn
                          ? "opacity-100 scale-100 z-10"
                          : "opacity-0 scale-[1.04] z-0 pointer-events-none"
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
                    </div>
                  );
                })}
              </div>

              {/* Clean Paper telemetry plate docked cleanly at bottom */}
              {activeItem && (
                <div className="absolute inset-x-4 bottom-4 rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)]/96 backdrop-blur-xs p-4 flex items-end justify-between gap-4 z-30">
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-[12px] font-medium text-[var(--color-pewter)] tabular-nums">
                      0{activeIndex + 1} / 0{items.length} · {activeItem.meta}
                    </span>
                    <p className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--color-ink)] truncate">
                      {activeItem.title}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-[6px] bg-[var(--color-fog)] border border-[var(--color-mist)] text-[var(--color-ink)] px-2.5 py-1 text-[12px] font-semibold tabular-nums">
                    {activeItem.metric}
                  </span>
                </div>
              )}

              {/* Scroll-linked Ember progress rail along bottom edge */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[3px] bg-[var(--color-fog)] z-30"
              >
                <motion.div
                  style={{
                    scaleX: prefersReduced
                      ? (activeIndex + 1) / items.length
                      : scrollYProgress,
                  }}
                  className="h-full origin-left bg-[var(--color-ember)]"
                />
              </div>
            </div>

            {/* Interactive chapter quick-jump rail */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                const label =
                  item.shortLabel ??
                  item.meta.split("·")[0]?.trim() ??
                  item.title;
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
                      "min-h-[44px] rounded-[12px] border px-3.5 py-2 text-left text-[13px] font-medium transition-colors truncate flex items-center gap-2",
                      isActive
                        ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                        : "border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-graphite)] hover:text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                    )}
                  >
                    <span
                      className={cn(
                        "size-1.5 rounded-full shrink-0",
                        isActive
                          ? "bg-[var(--color-ember)]"
                          : "bg-[var(--color-mist)]"
                      )}
                    />
                    <span className="truncate">
                      0{idx + 1}. {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrolling Story Cards Column */}
          <div
            className={cn(
              "flex flex-col gap-4 md:gap-6",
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
                    "relative rounded-[12px] border transition-colors duration-300 flex flex-col justify-between gap-6 p-6 md:p-8 lg:min-h-[44svh]",
                    isActive
                      ? "bg-[var(--color-paper)] border-[var(--color-ink)]"
                      : "bg-[var(--color-paper)] border-[var(--color-mist)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`story-active-rail-${heading}`}
                      aria-hidden="true"
                      transition={{ duration: 0.28, ease: EXPO_EASE }}
                      className="hidden lg:block absolute left-0 top-5 bottom-5 w-[3px] rounded-r-full bg-[var(--color-ember)]"
                    />
                  )}

                  {/* Mobile/Tablet crisp AI visual inside each card */}
                  <div className="lg:hidden relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[12px] font-medium text-[var(--color-pewter)]">
                        {item.meta}
                      </span>
                      <span className="rounded-[6px] bg-[var(--color-fog)] border border-[var(--color-mist)] px-2.5 py-1 text-[12px] font-semibold tabular-nums text-[var(--color-ink)]">
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="type-heading-sm text-[var(--color-ink)]">
                      <Link
                        href={item.href}
                        className="hover:text-[var(--color-ember)] transition-colors"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="text-[15px] leading-[1.55] text-[var(--color-graphite)]">
                      {item.summary}
                    </p>

                    {item.bullets && item.bullets.length > 0 && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                        {item.bullets.slice(0, 4).map((bullet) => (
                          <li
                            key={bullet}
                            className="rounded-[6px] bg-[var(--color-fog)] px-3.5 py-2.5 text-[13px] font-medium leading-snug text-[var(--color-ink)] tabular-nums"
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
                      className="group/link inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-semibold text-[var(--color-ink)] hover:text-[var(--color-ember)] transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="size-4 text-[var(--color-ember)] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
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
