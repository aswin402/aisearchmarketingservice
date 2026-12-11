"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface GsapRevealGroupProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  duration?: number;
}

/**
 * GSAP ScrollTrigger staggered entrance for grids, card rows, and lists.
 * Uses gsap.matchMedia() so prefers-reduced-motion renders immediately with zero lag.
 */
export function GsapRevealGroup({
  children,
  className,
  stagger = 0.08,
  y = 26,
  duration = 0.72,
}: GsapRevealGroupProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;
      const targets = root.querySelectorAll<HTMLElement>("[data-gsap-item]");
      if (targets.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          targets,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            stagger,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: root,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [stagger, y, duration] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

interface GsapParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
  aspectClassName?: string;
  travel?: number;
}

/**
 * True GSAP ScrollTrigger scrubbed parallax media frame with Brex 12px radius.
 */
export function GsapParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  aspectClassName = "aspect-[16/10]",
  travel = 8,
}: GsapParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const frame = frameRef.current;
      const media = mediaRef.current;
      if (!frame || !media) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          media,
          { yPercent: -travel, scale: 1.12 },
          {
            yPercent: travel,
            scale: 1.04,
            ease: "none",
            scrollTrigger: {
              trigger: frame,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.55,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: frameRef, dependencies: [travel] }
  );

  return (
    <div
      ref={frameRef}
      className={cn(
        "relative overflow-hidden rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)]",
        aspectClassName,
        className
      )}
    >
      <div
        ref={mediaRef}
        className="absolute inset-x-0 -top-[9%] -bottom-[9%] will-change-transform"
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

interface GsapNumberCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  duration?: number;
}

/**
 * GSAP-powered smooth rolling odometer readout for diagnostic gauges and KPI figures.
 */
export function GsapNumberCounter({
  value,
  suffix = "",
  prefix = "",
  className,
  duration = 0.65,
}: GsapNumberCounterProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const prevValue = useRef<number>(value);

  useGSAP(() => {
    const node = spanRef.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      node.textContent = `${prefix}${Math.round(value)}${suffix}`;
      prevValue.current = value;
      return;
    }

    const proxy = { current: prevValue.current };
    const tween = gsap.to(proxy, {
      current: value,
      duration,
      ease: "power3.out",
      onUpdate: () => {
        node.textContent = `${prefix}${Math.round(proxy.current)}${suffix}`;
      },
      onComplete: () => {
        prevValue.current = value;
      },
    });

    return () => {
      tween.kill();
    };
  }, [value, prefix, suffix, duration]);

  return (
    <span ref={spanRef} className={cn("tabular-nums", className)}>
      {prefix}
      {Math.round(value)}
      {suffix}
    </span>
  );
}
