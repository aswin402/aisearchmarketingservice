"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, PlayCircle } from "lucide-react";
import { homepageData } from "@/data/homepage";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroMonument() {
  const router = useRouter();
  const heroRef = useRef<HTMLElement>(null);
  const visualWrapRef = useRef<HTMLDivElement>(null);
  const [domainInput, setDomainInput] = useState("");

  useGSAP(
    () => {
      const root = heroRef.current;
      const visual = visualWrapRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = root.querySelectorAll<HTMLElement>("[data-hero-enter]");
        gsap.fromTo(
          items,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          }
        );

        if (visual) {
          gsap.fromTo(
            visual,
            { yPercent: 0, scale: 1.03 },
            {
              yPercent: 5,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const handleQuickAuditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = domainInput
      .trim()
      .replace(/^https?:\/\//, "")
      .replace(/\/.*$/, "");

    if (clean) {
      router.push(`/audit?domain=${encodeURIComponent(clean)}`);
      return;
    }

    const diag = document.getElementById("geo-diagnostic");
    if (diag) {
      diag.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      router.push("/audit");
    }
  };

  return (
    <>
      {/* Brex Asymmetric Light Hero — Paper (#ffffff) canvas, max-width 1200px */}
      <section
        ref={heroRef}
        aria-label="Hero"
        className="relative bg-[var(--color-paper)] pt-12 pb-16 md:pt-16 md:pb-20 overflow-clip"
      >
        <div className="page-frame grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left ~46%: Display headline + Graphite subtext + Domain Capture Input paired with Ember CTA + Ghost link */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div data-hero-enter className="flex items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-[6px] bg-[var(--color-fog)] border border-[var(--color-mist)] px-2.5 py-1 text-[12px] font-medium text-[var(--color-ink)]">
                <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
                GEO & Answer Engine Optimization
              </span>
            </div>

            <h1
              data-hero-enter
              className="font-flecha-display text-[clamp(2.65rem,4.9vw,4.5rem)] leading-[1.03] tracking-[-0.03em] text-[var(--color-ink)] max-w-[14ch]"
            >
              Earn verifiable AI search citations.
            </h1>

            <p
              data-hero-enter
              className="text-[18px] md:text-[20px] font-normal leading-[1.42] tracking-[-0.01em] text-[var(--color-graphite)] max-w-[46ch]"
            >
              {homepageData.hero.supportingSentence}
            </p>

            {/* Brex Email/Domain Capture Input paired horizontally with filled Ember CTA */}
            <form
              data-hero-enter
              onSubmit={handleQuickAuditSubmit}
              className="flex flex-col sm:flex-row gap-2 max-w-[480px] pt-1"
            >
              <label htmlFor="hero-domain-capture" className="sr-only">
                Enter your company domain
              </label>
              <input
                id="hero-domain-capture"
                type="text"
                value={domainInput}
                onChange={(e) => setDomainInput(e.target.value)}
                placeholder="Enter your domain (e.g. acme.com)"
                className="w-full sm:flex-1 h-12 min-h-[48px] rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] px-4 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-steel)] focus:outline-none focus:border-[var(--color-ink)] transition-colors"
              />
              <Button
                type="submit"
                className="h-12 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[15px] tracking-[-0.01em] hover:bg-[#e04f00] transition-colors shrink-0 border-0"
              >
                <span>Get started</span>
                <ArrowRight className="size-4 ml-1.5" />
              </Button>
            </form>

            {/* Brex Ghost Link Button prefixed with small Ember icon */}
            <div
              data-hero-enter
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1"
            >
              <Link
                href="/research/ai-citation-benchmarks-2026"
                className="group inline-flex items-center gap-2 min-h-[44px] text-[14px] font-medium text-[var(--color-ink)] hover:text-[var(--color-ember)] transition-colors"
              >
                <PlayCircle className="size-4 text-[var(--color-ember)] shrink-0" />
                <span>Read the 2026 citation study</span>
              </Link>
              <a
                href="#geo-diagnostic"
                className="inline-flex items-center min-h-[44px] text-[14px] font-medium text-[var(--color-graphite)] hover:text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-mist)] hover:decoration-[var(--color-ink)] transition-colors"
              >
                Try interactive diagnostic
              </a>
            </div>
          </div>

          {/* Right ~54%: High-key Brex optical hardware product stage */}
          <div data-hero-enter className="lg:col-span-6 flex flex-col gap-3">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)]">
              <div
                ref={visualWrapRef}
                className="absolute inset-0 will-change-transform"
              >
                <Image
                  src={homepageData.hero.image}
                  alt={homepageData.hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Clean flat Paper/Fog telemetry spec strip — zero drop shadows */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[12px] bg-[var(--color-fog)] p-3.5 flex flex-col gap-0.5">
                <span className="text-[12px] font-medium text-[var(--color-pewter)]">
                  Engines tracked
                </span>
                <span className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] tabular-nums">
                  5 live LLMs
                </span>
              </div>
              <div className="rounded-[12px] bg-[var(--color-fog)] p-3.5 flex flex-col gap-0.5">
                <span className="text-[12px] font-medium text-[var(--color-pewter)]">
                  Baseline audit
                </span>
                <span className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] tabular-nums">
                  250 prompts
                </span>
              </div>
              <div className="rounded-[12px] bg-[var(--color-fog)] p-3.5 flex flex-col gap-0.5">
                <span className="text-[12px] font-medium text-[var(--color-pewter)]">
                  Delivery window
                </span>
                <span className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] tabular-nums">
                  3 weeks
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brex Fog-Banded Monochrome Engine Coverage Grid (honest live engine stack — zero fake customer logos) */}
      <section
        aria-label="Covered AI answer engines"
        className="w-full bg-[var(--color-fog)] py-12 md:py-16 border-y border-[var(--color-mist)]/50"
      >
        <div className="page-frame flex flex-col gap-8">
          <h2 className="text-center text-[20px] md:text-[24px] font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
            Engineered for citation across every live AI answer engine
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {siteConfig.aiEngines.map((engine) => (
              <div
                key={engine.id}
                className="rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-mist)]/70 px-4 py-4 flex flex-col items-center justify-center text-center gap-1"
              >
                <span className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--color-steel)]">
                  {engine.name}
                </span>
                <span className="text-[12px] font-medium text-[var(--color-pewter)] tabular-nums">
                  {engine.crawler}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
