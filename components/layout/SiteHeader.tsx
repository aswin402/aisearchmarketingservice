"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Brex Top Announcement Bar: Full-bleed Carbon (#15191e), Inter 12px weight 500 Paper text + inline Ember link */}
      <div className="w-full bg-[var(--color-carbon)] text-[var(--color-paper)] py-2 px-4">
        <div className="page-frame flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[12px] font-medium leading-[1.4] tracking-[-0.01em]">
          <span className="text-[var(--color-paper)]/90">
            2026 Multi-Engine Citation Benchmark: 1,500 commercial prompts tested across five AI search engines.
          </span>
          <Link
            href="/research/ai-citation-benchmarks-2026"
            className="inline-flex items-center gap-1 font-semibold text-[var(--color-ember)] hover:underline underline-offset-4"
          >
            <span>Read the study</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* Brex Primary Navigation Bar: Paper (#ffffff) canvas, Ink links, Ember 12px-radius CTA */}
      <header
        className={cn(
          "w-full bg-[var(--color-paper)]/95 backdrop-blur-sm transition-colors duration-200 border-b",
          scrolled ? "border-[var(--color-mist)]" : "border-[var(--color-fog)]"
        )}
      >
        <div className="page-frame h-16 flex items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={siteConfig.name}
            className="hover:opacity-85 transition-opacity"
          >
            <BrandLogo variant="light" size="md" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {siteConfig.navLinks.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-1 text-[14px] font-medium tracking-[-0.01em] transition-colors",
                    active
                      ? "text-[var(--color-ink)]"
                      : "text-[var(--color-graphite)] hover:text-[var(--color-ink)]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[20px] h-[2px] bg-[var(--color-ember)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <Link
              href="/contact"
              className="text-[14px] font-medium text-[var(--color-ink)] hover:text-[var(--color-ember)] transition-colors"
            >
              Talk to an engineer
            </Link>
            <Button
              asChild
              className="h-10 px-4 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] tracking-[-0.01em] hover:bg-[#e04f00] transition-colors border-0"
            >
              <Link href={siteConfig.primaryCta.href}>
                {siteConfig.primaryCta.label}
              </Link>
            </Button>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <Button
              asChild
              size="sm"
              className="h-9 px-3.5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[13px] hover:bg-[#e04f00]"
            >
              <Link href={siteConfig.primaryCta.href}>Audit</Link>
            </Button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label="Open menu"
                  className="h-10 px-3 rounded-[12px] border border-[var(--color-mist)] text-[14px] font-medium text-[var(--color-ink)] hover:bg-[var(--color-fog)]"
                >
                  <Menu className="size-4 mr-1.5" />
                  Menu
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full max-w-sm bg-[var(--color-paper)] text-[var(--color-ink)] border-l border-[var(--color-mist)] p-6 flex flex-col justify-between"
              >
                <div className="flex flex-col gap-8">
                  <SheetHeader className="p-0 text-left">
                    <SheetTitle className="sr-only">
                      {siteConfig.name} navigation
                    </SheetTitle>
                    <BrandLogo variant="light" size="md" />
                  </SheetHeader>
                  <nav
                    aria-label="Mobile navigation"
                    className="flex flex-col gap-3"
                  >
                    {siteConfig.navLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="py-2 text-[20px] font-semibold tracking-[-0.01em] text-[var(--color-ink)] hover:text-[var(--color-ember)] transition-colors border-b border-[var(--color-fog)]"
                      >
                        {item.label}
                      </Link>
                    ))}
                    <div className="pt-3 flex flex-col gap-2.5">
                      <Link
                        href="/industries/b2b-saas"
                        onClick={() => setOpen(false)}
                        className="text-[15px] text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors"
                      >
                        Industries
                      </Link>
                      <Link
                        href="/glossary"
                        onClick={() => setOpen(false)}
                        className="text-[15px] text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors"
                      >
                        AI Search Glossary
                      </Link>
                      <Link
                        href="/compare/geo-vs-seo"
                        onClick={() => setOpen(false)}
                        className="text-[15px] text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors"
                      >
                        GEO vs SEO
                      </Link>
                      <Link
                        href="/about"
                        onClick={() => setOpen(false)}
                        className="text-[15px] text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors"
                      >
                        About & Methodology
                      </Link>
                      <Link
                        href="/contact"
                        onClick={() => setOpen(false)}
                        className="text-[15px] text-[var(--color-graphite)] hover:text-[var(--color-ink)] transition-colors"
                      >
                        Contact
                      </Link>
                    </div>
                  </nav>
                </div>
                <div className="flex flex-col gap-3 pt-6 border-t border-[var(--color-fog)]">
                  <Button
                    asChild
                    className="w-full h-12 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[15px] hover:bg-[#e04f00]"
                  >
                    <Link
                      href={siteConfig.primaryCta.href}
                      onClick={() => setOpen(false)}
                    >
                      {siteConfig.primaryCta.label}
                    </Link>
                  </Button>
                  <p className="text-[13px] text-[var(--color-pewter)]">
                    {siteConfig.email}
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </div>
  );
}
