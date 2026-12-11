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
import { cn } from "@/lib/utils";

const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const OUT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left bg-[var(--accent-brand)] z-50 pointer-events-none"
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
  delay = 0.08,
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
              duration: 0.82,
              delay: delay + index * 0.09,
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
  y = 20,
}: ChoreographedRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReduced ? false : { opacity: 0.2, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.01 }}
      transition={{
        duration: 0.68,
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
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${travelPercent}%`, `${travelPercent}%`]
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-clip bg-[var(--surface)]",
        aspectClassName,
        className
      )}
    >
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="absolute inset-x-0 -top-[7%] -bottom-[7%] will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover", imageClassName)}
        />
      </motion.div>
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
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0.05, 0.48],
    ["inset(0% 10% 0% 10%)", "inset(0% 0% 0% 0%)"]
  );
  const scale = useTransform(scrollYProgress, [0.05, 0.55], [1.1, 1.0]);
  const captionY = useTransform(scrollYProgress, [0.05, 0.5], [16, 0]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="opening-window-heading"
      className="relative py-20 md:py-24 bg-[var(--bg)]"
    >
      <div className="page-frame mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <h2
          id="opening-window-heading"
          className="font-display font-bold text-[length:var(--step-head)] leading-[0.98] tracking-[-0.03em] text-[var(--ink)] max-w-[16ch]"
        >
          {heading}
        </h2>
        <motion.p
          style={prefersReduced ? undefined : { y: captionY }}
          className="text-[length:var(--step-body)] text-[var(--muted-ink)] max-w-[44ch] leading-relaxed"
        >
          {caption}
        </motion.p>
      </div>

      <motion.div
        style={prefersReduced ? undefined : { clipPath }}
        className="relative w-full h-[54svh] md:h-[70svh] overflow-clip bg-[var(--surface)]"
      >
        <motion.div
          style={prefersReduced ? undefined : { scale }}
          className="relative w-full h-full will-change-transform"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>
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
          "text-[length:var(--step-lead)] leading-[1.35] tracking-[-0.015em] text-[var(--ink)] text-pretty",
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
        "text-[length:var(--step-lead)] leading-[1.35] tracking-[-0.015em] text-[var(--ink)] text-pretty",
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
  const opacity = useTransform(progress, range, [0.48, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className="inline-block">
        {word}
      </motion.span>
      {!isLast ? " " : ""}
    </>
  );
}
