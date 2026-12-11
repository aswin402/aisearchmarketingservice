"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { homepageData } from "@/data/homepage";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="relative w-full bg-[var(--color-abyss)] text-[var(--color-paper)] py-16 md:py-20">
      <div className="page-frame flex flex-col gap-14">
        {/* Top Conversion & Brand Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-white/12">
          <div className="flex flex-col gap-4 max-w-[48ch]">
            <Link href="/" className="w-fit hover:opacity-90 transition-opacity">
              <BrandLogo variant="dark" size="lg" />
            </Link>
            <p className="text-[15px] leading-[1.5] text-[#b9bbc6]">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button
              asChild
              className="h-11 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00] transition-colors"
            >
              <Link href={homepageData.footerClose.ctaHref}>
                <span>{homepageData.footerClose.ctaLabel}</span>
                <ArrowRight className="size-4 ml-1.5" />
              </Link>
            </Button>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center min-h-[44px] px-4 rounded-[12px] border border-white/20 text-[14px] font-medium text-[var(--color-paper)] hover:border-white/50 transition-colors"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>

        {/* Brex 4-Column Link Matrix */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {siteConfig.footerColumns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3.5">
              <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[var(--color-paper)]">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[14px] font-normal leading-[1.43] text-[#b9bbc6] hover:text-[var(--color-paper)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Crawler Index Strip */}
        <div className="pt-8 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-[#8b8d98]">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} ({siteConfig.domain}) ·{" "}
            {siteConfig.location}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#b9bbc6] hover:text-[var(--color-paper)] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
