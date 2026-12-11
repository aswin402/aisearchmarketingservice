"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/data/site";
import {
  evaluateGeoReadiness,
  verticalProfiles,
  type ReadinessSignals,
  type VerticalKey,
} from "@/lib/audit-engine";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

interface GeoReadinessCalculatorProps {
  compact?: boolean;
}

const SIGNAL_CONTROLS: {
  key: keyof ReadinessSignals;
  label: string;
  hint: string;
}[] = [
  {
    key: "ssrHtml",
    label: "Core copy & tables in SSR HTML",
    hint: "Pricing, docs, and specs visible in raw HTML without client-side JS",
  },
  {
    key: "aiCrawlersOpen",
    label: "OAI-SearchBot & PerplexityBot allowed",
    hint: "Verified in robots.txt and edge CDN/WAF logs with /llms.txt published",
  },
  {
    key: "connectedSchema",
    label: "Connected @graph JSON-LD schema",
    hint: "Unified Organization, Service/Product, Article, Person, and FAQPage graph",
  },
  {
    key: "answerFirstPages",
    label: "Answer-first commercial structure",
    hint: "Opening 45–65 word direct summaries and HTML comparison tables",
  },
  {
    key: "thirdPartyConsensus",
    label: "Third-party press & review parity",
    hint: "Consistent positioning across directories, reviews, and trade coverage",
  },
  {
    key: "originalResearch",
    label: "Dated primary benchmarks published",
    hint: "Original statistics and methodologies models cite as canonical sources",
  },
];

export function GeoReadinessCalculator({
  compact = false,
}: GeoReadinessCalculatorProps) {
  const [domain, setDomain] = useState("acme-cloud.io");
  const [vertical, setVertical] = useState<VerticalKey>("b2b-saas");
  const [engines, setEngines] = useState<string[]>([
    "chatgpt",
    "aio",
    "perplexity",
    "claude",
  ]);
  const [monthlyPages, setMonthlyPages] = useState<number>(4);
  const [signals, setSignals] = useState<ReadinessSignals>({
    ssrHtml: true,
    aiCrawlersOpen: true,
    connectedSchema: false,
    answerFirstPages: false,
    thirdPartyConsensus: true,
    originalResearch: false,
  });
  const [activeTab, setActiveTab] = useState<"engines" | "roadmap">("engines");

  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const result = useMemo(
    () =>
      evaluateGeoReadiness({
        domain,
        vertical,
        engines,
        monthlyPagesPublished: monthlyPages,
        signals,
      }),
    [domain, vertical, engines, monthlyPages, signals]
  );

  const toggleEngine = (id: string) => {
    setEngines((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const toggleSignal = (key: keyof ReadinessSignals) => {
    setSignals((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAuditRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Enter a work email to receive the 250-prompt audit spec.");
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain: domain.trim() || "unspecified-domain",
          email: email.trim(),
          vertical,
          engines,
          monthlyPagesPublished: monthlyPages,
          signals,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        toast.error(payload.error || "Unable to submit diagnostic request.");
        return;
      }
      setSubmittedRef(payload.referenceId);
      toast.success("Diagnostic brief logged. We reply within one business day.");
    } catch {
      toast.error("Network error while submitting request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="geo-diagnostic"
      aria-labelledby="diagnostic-heading"
      className={cn(
        "bg-[var(--surface)] text-[var(--ink)]",
        compact ? "py-24 md:py-32" : "py-12 md:py-16"
      )}
    >
      <div className="page-frame flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <h2
              id="diagnostic-heading"
              className="font-display text-[length:var(--step-head)] font-bold leading-[0.98] tracking-[-0.03em] text-[var(--ink)]"
            >
              AI citation readiness diagnostic
            </h2>
            <p className="text-[length:var(--step-body)] text-[var(--ink)] max-w-[56ch] leading-relaxed">
              Configure your domain’s technical crawl posture, content structure, and priority answer engines to inspect likely bottlenecks and a prioritized 90-day GEO sequence.
            </p>
          </div>
          {compact && (
            <div className="lg:col-span-5 flex lg:justify-end">
              <Link
                href="/audit"
                className="text-[length:var(--step-small)] font-medium text-[var(--accent-brand)] underline underline-offset-4 hover:text-[var(--ink)] transition-colors"
              >
                Open full standalone audit workspace
              </Link>
            </div>
          )}
        </div>

        {/* Strictly Equal-Height 50/50 Balanced Diagnostic Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left Interactive Controls Card */}
          <div className="h-full bg-[var(--bg)] p-6 md:p-9 flex flex-col justify-between gap-7">
            <div className="flex flex-col gap-7">
              {/* Domain + Vertical */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="geo-domain-input"
                    className="text-[length:var(--step-small)] font-medium text-[var(--ink)]"
                  >
                    Target domain
                  </label>
                  <Input
                    id="geo-domain-input"
                    type="text"
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="yourdomain.com"
                    className="h-11 rounded-none bg-[var(--surface)] border-0 text-[var(--ink)] placeholder:text-[var(--muted-ink)] focus-visible:ring-2 focus-visible:ring-[var(--accent-brand)]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[length:var(--step-small)] font-medium text-[var(--ink)]">
                    Industry vertical
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(Object.keys(verticalProfiles) as VerticalKey[]).map(
                      (key) => {
                        const active = vertical === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => setVertical(key)}
                            className={cn(
                              "min-h-[40px] px-3 py-1.5 text-[14px] font-medium transition-colors",
                              active
                                ? "bg-[var(--accent-brand)] text-[var(--accent-ink)]"
                                : "bg-[var(--surface)] text-[var(--muted-ink)] hover:text-[var(--ink)]"
                            )}
                          >
                            {verticalProfiles[key].label.split(" & ")[0]}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              </div>

              {/* Priority AI Search Engines */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[length:var(--step-small)] font-medium text-[var(--ink)]">
                  Priority AI search engines
                </span>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.aiEngines.map((engine) => {
                    const selected = engines.includes(engine.id);
                    return (
                      <button
                        key={engine.id}
                        type="button"
                        onClick={() => toggleEngine(engine.id)}
                        aria-pressed={selected}
                        className={cn(
                          "min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 text-[14px] font-medium transition-colors",
                          selected
                            ? "bg-[var(--accent-brand)] text-[var(--accent-ink)]"
                            : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-raised)]"
                        )}
                      >
                        <span>{engine.name}</span>
                        {selected && <Check className="size-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Six Verifiable Retrieval & Authority Signals */}
              <div className="flex flex-col gap-2.5">
                <span className="text-[length:var(--step-small)] font-medium text-[var(--ink)]">
                  Current retrieval & authority signals
                </span>
                <div className="flex flex-col gap-2">
                  {SIGNAL_CONTROLS.map((ctrl) => {
                    const active = signals[ctrl.key];
                    return (
                      <button
                        key={ctrl.key}
                        type="button"
                        onClick={() => toggleSignal(ctrl.key)}
                        aria-pressed={active}
                        className={cn(
                          "min-h-[56px] flex items-center justify-between gap-4 px-4 py-3 text-left transition-colors",
                          active
                            ? "bg-[var(--surface-raised)] text-[var(--ink)]"
                            : "bg-[var(--surface)] text-[var(--muted-ink)] hover:text-[var(--ink)]"
                        )}
                      >
                        <span className="flex flex-col gap-0.5 min-w-0">
                          <span className="text-[length:var(--step-small)] font-medium text-[var(--ink)]">
                            {ctrl.label}
                          </span>
                          <span className="text-[14px] leading-snug text-[var(--muted-ink)]">
                            {ctrl.hint}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "shrink-0 px-3 py-1 text-[14px] font-medium",
                            active
                              ? "bg-[var(--accent-brand)] text-[var(--accent-ink)]"
                              : "bg-[var(--bg)] text-[var(--muted-ink)]"
                          )}
                        >
                          {active ? "Active" : "Gap"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Monthly Editorial Cadence Slider pinned to card foot */}
            <div className="flex flex-col gap-3 bg-[var(--surface)] p-5">
              <div className="flex items-baseline justify-between gap-4">
                <label
                  htmlFor="cadence-slider"
                  className="text-[length:var(--step-small)] font-medium text-[var(--ink)]"
                >
                  Monthly high-intent guides or page restructures
                </label>
                <span className="tabular-nums text-[length:var(--step-small)] font-semibold text-[var(--accent-brand)]">
                  {monthlyPages} {monthlyPages === 1 ? "asset" : "assets"} / mo
                </span>
              </div>
              <Slider
                id="cadence-slider"
                min={0}
                max={12}
                step={1}
                value={[monthlyPages]}
                onValueChange={(vals) => setMonthlyPages(vals[0] ?? 4)}
                aria-label="Monthly editorial cadence"
              />
            </div>
          </div>

          {/* Right Live Diagnostic Readout Card (Matches Left Card Exact Height) */}
          <div className="h-full bg-[var(--bg)] p-6 md:p-9 flex flex-col justify-between gap-7">
            <div className="flex flex-col gap-7">
              {/* Score Header */}
              <div className="flex flex-wrap items-end justify-between gap-5 bg-[var(--surface)] p-6">
                <div className="flex items-baseline gap-3">
                  <motion.span
                    key={result.overallScore}
                    initial={{ opacity: 0.4, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-[clamp(2.8rem,4.2vw,3.85rem)] font-extrabold leading-none tabular-nums text-[var(--ink)]"
                  >
                    {result.overallScore}
                  </motion.span>
                  <span className="text-[length:var(--step-body)] text-[var(--muted-ink)] tabular-nums">
                    / 100 readiness
                  </span>
                </div>

                <div className="flex flex-col sm:items-end gap-1">
                  <span className="w-fit px-3 py-1 bg-[var(--accent-brand)] text-[var(--accent-ink)] text-[14px] font-semibold">
                    {result.band}
                  </span>
                  <span className="text-[14px] text-[var(--ink)] tabular-nums">
                    Citation leakage risk: {result.estimatedLeakageRisk}%
                  </span>
                </div>
              </div>

              {/* Design Spell: Sliding shared-layout view switcher keeping card heights perfectly equal */}
              <div
                role="tablist"
                aria-label="Diagnostic views"
                className="grid grid-cols-2 bg-[var(--surface)] p-1.5 gap-1.5"
              >
                {(
                  [
                    { id: "engines", label: `Engine Exposure (${result.engineBreakdown.length})` },
                    { id: "roadmap", label: `90-Day Roadmap (${result.priorityActions.length})` },
                  ] as const
                ).map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        "relative isolate min-h-[44px] px-4 py-2 text-[14px] font-medium transition-colors",
                        selected
                          ? "bg-[var(--accent-brand)] text-[var(--accent-ink)]"
                          : "bg-transparent text-[var(--ink)] hover:bg-[var(--surface-raised)]"
                      )}
                    >
                      {selected && (
                        <motion.span
                          layoutId="diagnostic-tab-pill"
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-0 bg-[var(--accent-brand)] z-0"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Content Panel */}
              <AnimatePresence mode="wait">
                {activeTab === "engines" ? (
                  <motion.div
                    key="engines"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col gap-5"
                  >
                    <h3 className="text-[length:var(--step-body)] font-semibold text-[var(--ink)]">
                      Engine-level exposure for {domain || "your domain"}
                    </h3>
                    <div className="flex flex-col gap-4">
                      {result.engineBreakdown.map((eng) => (
                        <div
                          key={eng.id}
                          className="bg-[var(--surface)] p-4 flex flex-col gap-2"
                        >
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="text-[length:var(--step-small)] font-semibold text-[var(--ink)]">
                              {eng.name}
                            </span>
                            <span className="tabular-nums text-[length:var(--step-small)] text-[var(--accent-brand)] font-semibold">
                              {eng.readiness}%
                            </span>
                          </div>
                          <div className="h-2 w-full bg-[var(--bg)] overflow-hidden">
                            <motion.div
                              initial={false}
                              animate={{ width: `${eng.readiness}%` }}
                              transition={{
                                duration: 0.45,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="h-full bg-[var(--accent-brand)]"
                            />
                          </div>
                          <p className="text-[length:var(--step-small)] text-[var(--ink)] leading-snug">
                            {eng.bottleneck}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="roadmap"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col gap-4"
                  >
                    <h3 className="text-[length:var(--step-body)] font-semibold text-[var(--ink)]">
                      Prioritized 90-day remediation sequence
                    </h3>
                    <ol className="flex flex-col gap-3">
                      {result.priorityActions.map((action, idx) => (
                        <li
                          key={action.title}
                          className="bg-[var(--surface)] p-4 flex flex-col gap-1.5"
                        >
                          <div className="flex items-baseline justify-between gap-3">
                            <span className="text-[length:var(--step-small)] font-semibold text-[var(--ink)]">
                              {idx + 1}. {action.title}
                            </span>
                            <span className="shrink-0 text-[14px] text-[var(--accent-brand)] tabular-nums">
                              {action.timeframe}
                            </span>
                          </div>
                          <p className="text-[length:var(--step-small)] text-[var(--ink)] leading-snug">
                            {action.reason}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Baseline Request Footer pinned to bottom matching left card edge */}
            <div className="bg-[var(--surface)] p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[length:var(--step-body)] font-semibold text-[var(--ink)]">
                  Recommended scope: {result.recommendedPackage}
                </span>
                <p className="text-[length:var(--step-small)] text-[var(--ink)] leading-snug">
                  Enter your work email to schedule a real 250-prompt live engine baseline for{" "}
                  <strong className="font-semibold">
                    {domain || "your site"}
                  </strong>
                  .
                </p>
              </div>

              {submittedRef ? (
                <div className="bg-[var(--bg)] p-4 text-[length:var(--step-small)] text-[var(--ink)]">
                  Audit brief received (Ref{" "}
                  <span className="tabular-nums font-semibold text-[var(--accent-brand)]">
                    {submittedRef}
                  </span>
                  ). Our retrieval team replies within one business day.
                </div>
              ) : (
                <form
                  onSubmit={handleAuditRequest}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <label htmlFor="audit-work-email" className="sr-only">
                    Work email
                  </label>
                  <Input
                    id="audit-work-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-11 rounded-none bg-[var(--bg)] border-0 text-[var(--ink)] placeholder:text-[var(--muted-ink)]"
                  />
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-11 px-6 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium hover:bg-[var(--ink)] hover:text-[var(--bg)] shrink-0"
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          data-icon="inline-start"
                          className="animate-spin"
                        />
                        Sending
                      </>
                    ) : (
                      "Request Baseline"
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
