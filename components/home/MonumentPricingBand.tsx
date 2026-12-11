"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pricingData } from "@/data/pricing";
import { ChoreographedReveal } from "@/components/motion/ScrollPrimitives";
import { Button } from "@/components/ui/button";

export function MonumentPricingBand() {
  const offer = pricingData.monumentOffer;

  return (
    <section
      aria-labelledby="pricing-band-heading"
      className="py-16 md:py-20 bg-[var(--color-fog)]"
    >
      <div className="page-frame">
        <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-7 md:p-12 flex flex-col gap-10">
          <ChoreographedReveal className="flex flex-col gap-3">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Transparent Entry Scope
            </span>
            <h2
              id="pricing-band-heading"
              className="font-flecha-display text-[clamp(2rem,4vw,3.35rem)] leading-[1.08] tracking-[-0.03em] text-[var(--color-ink)] max-w-[24ch]"
            >
              {offer.lineOne}{" "}
              <span className="inline-block rounded-[6px] bg-[var(--color-fog)] border border-[var(--color-mist)] px-2.5 py-0.5 font-sans font-semibold text-[var(--color-ink)] tabular-nums">
                {offer.priceBlock}
              </span>{" "}
              {offer.lineTwo}
            </h2>
          </ChoreographedReveal>

          <ChoreographedReveal
            delay={0.08}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-6 border-t border-[var(--color-fog)]"
          >
            <p className="md:col-span-6 text-[16px] leading-[1.55] text-[var(--color-graphite)] max-w-[48ch]">
              {offer.supportingSentence}
            </p>

            <div className="md:col-span-6 flex flex-col md:items-end gap-3">
              <div className="flex flex-wrap gap-3">
                <Button
                  asChild
                  className="h-11 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00] transition-colors"
                >
                  <Link href={offer.ctaHref}>
                    <span>{offer.ctaLabel}</span>
                    <ArrowRight className="size-4 ml-1.5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 px-5 rounded-[12px] border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-ink)] font-semibold text-[14px] hover:bg-[var(--color-fog)] transition-colors"
                >
                  <Link href="/pricing">Compare all tiers</Link>
                </Button>
              </div>

              <Link
                href={offer.secondaryLinkHref}
                className="text-[13.5px] font-medium text-[var(--color-graphite)] underline underline-offset-4 decoration-[var(--color-mist)] hover:text-[var(--color-ink)] hover:decoration-[var(--color-ink)] transition-colors"
              >
                {offer.secondaryLinkLabel}
              </Link>
            </div>
          </ChoreographedReveal>
        </div>
      </div>
    </section>
  );
}
