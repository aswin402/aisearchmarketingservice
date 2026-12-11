"use client";

import React from "react";
import Link from "next/link";
import { pricingData } from "@/data/pricing";
import { ChoreographedReveal } from "@/components/motion/ScrollPrimitives";
import { Button } from "@/components/ui/button";

export function MonumentPricingBand() {
  const offer = pricingData.monumentOffer;

  return (
    <section
      aria-labelledby="pricing-band-heading"
      className="py-24 md:py-32 bg-[var(--bg)]"
    >
      <div className="page-frame flex flex-col gap-12 md:gap-14">
        <ChoreographedReveal>
          <h2
            id="pricing-band-heading"
            className="font-display font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink)] text-[clamp(1.85rem,4.6vw,4.25rem)] max-w-[22ch]"
          >
            {offer.lineOne}{" "}
            <span className="inline-block bg-[var(--accent-brand)] text-[var(--accent-ink)] px-[0.2em] py-[0.02em] tabular-nums">
              {offer.priceBlock}
            </span>{" "}
            {offer.lineTwo}
          </h2>
        </ChoreographedReveal>

        <ChoreographedReveal
          delay={0.1}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
        >
          <p className="md:col-span-6 text-[length:var(--step-body)] leading-[1.55] text-[var(--ink)] max-w-[46ch]">
            {offer.supportingSentence}
          </p>

          <div className="md:col-span-6 flex flex-col md:items-end gap-4">
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                className="h-12 px-8 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium text-[15px] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors"
              >
                <Link href={offer.ctaHref}>{offer.ctaLabel}</Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                className="h-12 px-7 rounded-none bg-[var(--surface)] text-[var(--ink)] font-medium text-[15px] hover:bg-[var(--surface-raised)] transition-colors"
              >
                <Link href="/pricing">Compare all tiers</Link>
              </Button>
            </div>

            <Link
              href={offer.secondaryLinkHref}
              className="text-[15px] text-[var(--ink)] underline underline-offset-4 decoration-[var(--muted-ink)] hover:decoration-[var(--accent-brand)] transition-colors"
            >
              {offer.secondaryLinkLabel}
            </Link>
          </div>
        </ChoreographedReveal>
      </div>
    </section>
  );
}
