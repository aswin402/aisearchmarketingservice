"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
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
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidHeader = !isHome || scrolled;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-colors duration-300",
        solidHeader ? "bg-[var(--bg)]" : "bg-transparent"
      )}
    >
      <div className="page-frame h-16 md:h-[72px] flex items-center justify-between gap-6">
        <Link
          href="/"
          className={cn(
            "font-display text-[14px] md:text-[15px] font-bold tracking-[-0.02em] text-[var(--ink)] transition-opacity duration-200 hover:opacity-80",
            isHome && !scrolled
              ? "opacity-0 pointer-events-none"
              : "opacity-100"
          )}
        >
          {siteConfig.shortName}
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
                  "text-[15px] font-medium transition-colors duration-200 underline-offset-[5px] decoration-[1.5px]",
                  active
                    ? "text-[var(--ink)] underline decoration-[var(--accent-brand)]"
                    : "text-[var(--ink)]/85 hover:text-[var(--ink)] hover:underline hover:decoration-[var(--ink)]/50"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          <Button
            asChild
            className="h-10 px-5 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium text-[14px] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors duration-200"
          >
            <Link href={siteConfig.primaryCta.href}>
              {siteConfig.primaryCta.label}
            </Link>
          </Button>
        </nav>

        <div className="md:hidden flex items-center gap-3">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Open menu"
                className="h-10 px-3 rounded-none text-[15px] font-medium text-[var(--ink)] hover:bg-[var(--surface)]"
              >
                <Menu data-icon="inline-start" />
                Menu
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full max-w-sm bg-[var(--bg)] text-[var(--ink)] border-0 p-6 flex flex-col justify-between"
            >
              <div className="flex flex-col gap-8">
                <SheetHeader className="p-0 text-left">
                  <SheetTitle className="font-display text-lg text-[var(--ink)]">
                    {siteConfig.name}
                  </SheetTitle>
                </SheetHeader>
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-5"
                >
                  {siteConfig.navLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="text-2xl font-medium text-[var(--ink)] hover:text-[var(--accent-brand)] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/industries/b2b-saas"
                    onClick={() => setOpen(false)}
                    className="text-lg text-[var(--muted-ink)] hover:text-[var(--ink)] transition-colors"
                  >
                    Industries
                  </Link>
                  <Link
                    href="/glossary"
                    onClick={() => setOpen(false)}
                    className="text-lg text-[var(--muted-ink)] hover:text-[var(--ink)] transition-colors"
                  >
                    AI Search Glossary
                  </Link>
                  <Link
                    href="/compare/geo-vs-seo"
                    onClick={() => setOpen(false)}
                    className="text-lg text-[var(--muted-ink)] hover:text-[var(--ink)] transition-colors"
                  >
                    GEO vs SEO
                  </Link>
                  <Link
                    href="/about"
                    onClick={() => setOpen(false)}
                    className="text-lg text-[var(--muted-ink)] hover:text-[var(--ink)] transition-colors"
                  >
                    About
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="text-lg text-[var(--muted-ink)] hover:text-[var(--ink)] transition-colors"
                  >
                    Contact
                  </Link>
                </nav>
              </div>
              <div className="flex flex-col gap-4 pt-8">
                <Button
                  asChild
                  className="w-full h-12 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium text-[16px] hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                >
                  <Link
                    href={siteConfig.primaryCta.href}
                    onClick={() => setOpen(false)}
                  >
                    {siteConfig.primaryCta.label}
                  </Link>
                </Button>
                <p className="text-[13px] text-[var(--muted-ink)]">
                  {siteConfig.email}
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
