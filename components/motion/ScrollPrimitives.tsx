"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const OUT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] origin-left bg-[var(--color-ember)] z-50 pointer-events-none"
    />
  );
}

interface MaskedLineRevealProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}

export function MaskedLineReveal({
  lines,
  as = "h2",
  className,
  delay = 0.06,
}: MaskedLineRevealProps) {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={cn("text-balance", className)}>
      {lines.map((line, index) => (
        <span
          key={line + index}
          className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
        >
          <motion.span
            className="block"
            initial={prefersReduced ? false : { y: "102%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.01 }}
            transition={{
              duration: 0.78,
              delay: delay + index * 0.08,
              ease: EXPO_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface ChoreographedRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function ChoreographedReveal({
  children,
  className,
  delay = 0,
  y = 18,
}: ChoreographedRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? false : { opacity: 0.15, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{
        duration: 0.62,
        delay,
        ease: OUT_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxImageFrameProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  travelPercent?: number;
  aspectClassName?: string;
}

export function ParallaxImageFrame({
  src,
  alt,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  travelPercent = 6,
  aspectClassName = "aspect-[4/3]",
}: ParallaxImageFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = containerRef.current;
      const media = mediaRef.current;
      if (!root || !media) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          media,
          { yPercent: -travelPercent },
          {
            yPercent: travelPercent,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [travelPercent] }
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)]",
        aspectClassName,
        className
      )}
    >
      <div
        ref={mediaRef}
        className="absolute inset-x-0 -top-[8%] -bottom-[8%] will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover", imageClassName)}
        />
      </div>
    </div>
  );
}

interface OpeningWindowParallaxProps {
  src: string;
  alt: string;
  heading: string;
  caption: string;
}

export function OpeningWindowParallax({
  src,
  alt,
  heading,
  caption,
}: OpeningWindowParallaxProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const win = windowRef.current;
      const imgWrap = imageWrapRef.current;
      if (!section || !win || !imgWrap) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          win,
          { scale: 0.94, borderRadius: "20px" },
          {
            scale: 1,
            borderRadius: "12px",
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              end: "center 48%",
              scrub: 0.65,
            },
          }
        );

        gsap.fromTo(
          imgWrap,
          { yPercent: -7, scale: 1.1 },
          {
            yPercent: 7,
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.65,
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
      aria-labelledby="opening-window-heading"
      className="relative py-16 md:py-20 bg-[var(--color-fog)]"
    >
      <div className="page-frame flex flex-col gap-8 md:gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:items-end">
          <div className="md:col-span-6 flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Retrieval Architecture
            </span>
            <h2
              id="opening-window-heading"
              className="type-heading-lg text-[var(--color-ink)]"
            >
              {heading}
            </h2>
          </div>
          <p className="md:col-span-6 text-[16px] leading-[1.5] text-[var(--color-graphite)] max-w-[54ch] md:justify-self-end">
            {caption}
          </p>
        </div>

        <div
          ref={windowRef}
          className="relative w-full h-[46svh] md:h-[62svh] min-h-[340px] max-h-[580px] overflow-hidden rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] will-change-transform"
        >
          <div
            ref={imageWrapRef}
            className="absolute inset-x-0 -top-[9%] -bottom-[9%] will-change-transform"
          >
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

interface InkFillStatementProps {
  text: string;
  className?: string;
}

export function InkFillStatement({ text, className }: InkFillStatementProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 86%", "end 48%"],
  });

  const words = text.split(" ");

  if (prefersReduced) {
    return (
      <p
        className={cn(
          "text-[20px] leading-[1.4] tracking-[-0.01em] text-[var(--color-ink)] text-pretty",
          className
        )}
      >
        {text}
      </p>
    );
  }

  return (
    <p
      ref={ref}
      className={cn(
        "text-[20px] leading-[1.4] tracking-[-0.01em] text-[var(--color-ink)] text-pretty",
        className
      )}
    >
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1.6 / words.length);
        return (
          <InkWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            isLast={index === words.length - 1}
          />
        );
      })}
    </p>
  );
}

function InkWord({
  word,
  progress,
  range,
  isLast,
}: {
  word: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  range: [number, number];
  isLast: boolean;
}) {
  const opacity = useTransform(progress, range, [0.35, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className="inline-block">
        {word}
      </motion.span>
      {!isLast ? " " : ""}
    </>
  );
}
