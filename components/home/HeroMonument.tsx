"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { homepageData } from "@/data/homepage";
import { Button } from "@/components/ui/button";

const EXPO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroMonument() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "7%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);
  const veilOpacity = useTransform(scrollYProgress, [0, 1], [0.1, 0.4]);
  const wordmarkScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ["0px", "-14px"]);

  return (
    <section
      ref={heroRef}
      aria-label="Hero"
      className="relative h-[100svh] min-h-[680px] max-h-[1040px] flex flex-col justify-between bg-[var(--bg)] overflow-clip"
    >
      {/* Top 54% full-bleed architectural photograph touching top, left, right edges */}
      <div className="relative w-full h-[48svh] md:h-[55svh] overflow-clip bg-[var(--surface)]">
        <motion.div
          style={prefersReduced ? undefined : { y: photoY, scale: photoScale }}
          initial={prefersReduced ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: EXPO_EASE }}
          className="relative w-full h-full will-change-transform"
        >
          <Image
            src={homepageData.hero.image}
            alt={homepageData.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_38%]"
          />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ opacity: prefersReduced ? 0.12 : veilOpacity }}
          className="absolute inset-0 bg-[#161c1a] pointer-events-none"
        />
      </div>

      {/* Bottom 45% flat green-black ground anchored flush to the photograph */}
      <div className="flex-1 flex flex-col justify-between bg-[var(--bg)] pt-6 md:pt-7 pb-5 md:pb-6">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0.2, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: EXPO_EASE }}
          className="page-frame grid grid-cols-1 md:grid-cols-12 items-start gap-5"
        >
          <p className="md:col-span-6 lg:col-span-5 text-[length:var(--step-body)] leading-[1.48] text-[var(--ink)] max-w-[46ch]">
            {homepageData.hero.supportingSentence}
          </p>
          <div className="md:col-span-6 lg:col-span-7 flex md:justify-end items-center gap-6">
            <Link
              href="/research"
              className="text-[15px] font-medium text-[var(--muted-ink)] hover:text-[var(--ink)] underline underline-offset-4 decoration-[var(--muted-ink)]/50 hover:decoration-[var(--ink)] transition-colors"
            >
              Read 2026 citation study
            </Link>
            <Button
              asChild
              className="h-12 px-7 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium text-[15px] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
            >
              <Link href={homepageData.hero.primaryActionHref}>
                {homepageData.hero.primaryActionLabel}
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Single-line wide monumental H1 fitting cleanly above the fold at 390, 768, and 1440 */}
        <div className="page-frame pt-4">
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { scale: wordmarkScale, y: wordmarkY }
            }
            className="origin-bottom-left will-change-transform"
          >
            <h1 className="font-display font-extrabold tracking-[-0.045em] leading-[0.88] text-[var(--ink)] uppercase text-[length:var(--step-monument)]">
              <span className="block overflow-hidden whitespace-nowrap">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { y: "102%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.82, delay: 0.06, ease: EXPO_EASE }}
                >
                  {homepageData.hero.monumentTitle}
                </motion.span>
              </span>
              <span className="block overflow-hidden whitespace-nowrap text-[length:var(--step-lead)] tracking-[0.04em] leading-[1.2] mt-2 text-[var(--muted-ink)] font-bold">
                <motion.span
                  className="block"
                  initial={prefersReduced ? false : { y: "102%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.82, delay: 0.16, ease: EXPO_EASE }}
                >
                  {homepageData.hero.monumentSubtitle}
                </motion.span>
              </span>
            </h1>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
