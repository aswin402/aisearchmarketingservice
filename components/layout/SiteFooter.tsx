"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/data/site";
import { homepageData } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  const monumentScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-[var(--field-bone)] text-[var(--field-bone-ink)] pt-20 md:pt-28"
    >
      <div className="page-frame flex flex-col gap-16 md:gap-24">
        {/* Upper Invitation + Quick Contact Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.94] tracking-[-0.03em] text-[var(--field-bone-ink)] max-w-[14ch] text-balance">
              {homepageData.footerClose.invitation}
            </h2>
            <div className="flex flex-wrap items-center gap-6">
              <Button
                asChild
                className="h-12 px-7 rounded-none bg-[var(--field-bone-ink)] text-[var(--field-bone)] font-medium text-[15px] hover:bg-[#24322d] transition-colors"
              >
                <Link href={homepageData.footerClose.ctaHref}>
                  {homepageData.footerClose.ctaLabel}
                </Link>
              </Button>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-[16px] font-medium text-[var(--field-bone-ink)] underline underline-offset-4 decoration-[var(--field-bone-ink)]/40 hover:decoration-[var(--field-bone-ink)] transition-colors"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            {siteConfig.footerColumns.map((col) => (
              <div key={col.title} className="flex flex-col gap-3">
                <h3 className="text-[14px] font-semibold text-[var(--field-bone-ink)]">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-2">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[14px] leading-snug text-[var(--field-bone-ink)]/75 hover:text-[var(--field-bone-ink)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Credits and Legal Strip directly above cropped monument */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[var(--field-bone-ink)]/75">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} ({siteConfig.domain}).{" "}
            {siteConfig.location}.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-[var(--field-bone-ink)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Signature Cropped Monumental Wordmark */}
      <div className="w-full overflow-hidden pt-4 select-none" aria-hidden="true">
        <motion.div
          style={prefersReduced ? undefined : { scale: monumentScale }}
          className="origin-bottom-left will-change-transform"
        >
          <p className="font-display font-bold whitespace-nowrap leading-[0.82] tracking-[-0.045em] text-[clamp(5.2rem,15.5vw,16rem)] text-[var(--field-bone-ink)] translate-y-[22%] pl-4 md:pl-8">
            {siteConfig.monumentFooter}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
