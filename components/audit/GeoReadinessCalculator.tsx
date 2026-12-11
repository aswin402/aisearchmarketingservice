"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Loader2,
  Radar,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { siteConfig } from "@/data/site";
import {
  evaluateGeoReadiness,
  verticalProfiles,
  type ReadinessSignals,
  type VerticalKey,
} from "@/lib/audit-engine";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { GsapNumberCounter } from "@/components/motion/GsapScrollEffects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface GeoReadinessCalculatorProps {
  compact?: boolean;
  initialDomain?: string;
}

interface SignalSpec {
  key: keyof ReadinessSignals;
  group: "crawl" | "authority";
  label: string;
  shortLabel: string;
  weight: number;
  hint: string;
}

const SIGNAL_SPECS: SignalSpec[] = [
  {
    key: "ssrHtml",
    group: "crawl",
    label: "Core copy & pricing in SSR HTML",
    shortLabel: "SSR HTML",
    weight: 16,
    hint: "Docs, specs, and pricing tables render in raw HTML without client-side JS.",
  },
  {
    key: "aiCrawlersOpen",
    group: "crawl",
    label: "Search bots allowed + /llms.txt",
    shortLabel: "AI Bot Access",
    weight: 16,
    hint: "OAI-SearchBot & PerplexityBot receive HTTP 200 past CDN/WAF rules.",
  },
  {
    key: "connectedSchema",
    group: "crawl",
    label: "Connected @graph JSON-LD",
    shortLabel: "Entity Schema",
    weight: 14,
    hint: "Unified @id graph tying Organization, Service/Product, Article, and Person.",
  },
  {
    key: "answerFirstPages",
    group: "authority",
    label: "Answer-first commercial structure",
    shortLabel: "Answer-First Copy",
    weight: 16,
    hint: "45–65 word direct definitions and clean comparison tables in opening prose.",
  },
  {
    key: "thirdPartyConsensus",
    group: "authority",
    label: "Third-party press & review parity",
    shortLabel: "External Consensus",
    weight: 14,
    hint: "Consistent positioning across review directories and trade journals.",
  },
  {
    key: "originalResearch",
    group: "authority",
    label: "Dated primary benchmarks",
    shortLabel: "Primary Data",
    weight: 10,
    hint: "Original industry studies and tables models cite as canonical sources.",
  },
];

const VERTICAL_PRESETS: Record<
  VerticalKey,
  {
    sampleDomain: string;
    monthlyPages: number;
    signals: ReadinessSignals;
  }
> = {
  "b2b-saas": {
    sampleDomain: "acme-cloud.io",
    monthlyPages: 4,
    signals: {
      ssrHtml: true,
      aiCrawlersOpen: true,
      connectedSchema: false,
      answerFirstPages: false,
      thirdPartyConsensus: true,
      originalResearch: false,
    },
  },
  fintech: {
    sampleDomain: "ledgerflow.com",
    monthlyPages: 3,
    signals: {
      ssrHtml: true,
      aiCrawlersOpen: false,
      connectedSchema: true,
      answerFirstPages: false,
      thirdPartyConsensus: true,
      originalResearch: false,
    },
  },
  ecommerce: {
    sampleDomain: "nordicgear.store",
    monthlyPages: 6,
    signals: {
      ssrHtml: false,
      aiCrawlersOpen: true,
      connectedSchema: true,
      answerFirstPages: false,
      thirdPartyConsensus: false,
      originalResearch: false,
    },
  },
  healthcare: {
    sampleDomain: "clarionhealth.org",
    monthlyPages: 4,
    signals: {
      ssrHtml: true,
      aiCrawlersOpen: true,
      connectedSchema: false,
      answerFirstPages: true,
      thirdPartyConsensus: true,
      originalResearch: false,
    },
  },
  services: {
    sampleDomain: "meridianadvisory.co",
    monthlyPages: 2,
    signals: {
      ssrHtml: true,
      aiCrawlersOpen: true,
      connectedSchema: false,
      answerFirstPages: false,
      thirdPartyConsensus: false,
      originalResearch: false,
    },
  },
};

const ALL_FIXED_SIGNALS: ReadinessSignals = {
  ssrHtml: true,
  aiCrawlersOpen: true,
  connectedSchema: true,
  answerFirstPages: true,
  thirdPartyConsensus: true,
  originalResearch: true,
};

export function GeoReadinessCalculator({
  compact = false,
  initialDomain,
}: GeoReadinessCalculatorProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scanTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReduced = useReducedMotion();

  const [domain, setDomain] = useState(initialDomain || "acme-cloud.io");
  const [vertical, setVertical] = useState<VerticalKey>("b2b-saas");
  const [engines, setEngines] = useState<string[]>([
    "chatgpt",
    "aio",
    "perplexity",
    "claude",
    "gemini",
  ]);
  const [monthlyPages, setMonthlyPages] = useState<number>(4);
  const [signals, setSignals] = useState<ReadinessSignals>(
    VERTICAL_PRESETS["b2b-saas"].signals
  );
  const [simulateFixed, setSimulateFixed] = useState(false);
  const [activeTab, setActiveTab] = useState<"engines" | "signals" | "roadmap">(
    "engines"
  );
  const [isScanning, setIsScanning] = useState(false);

  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
    };
  }, []);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;
      const cards = root.querySelectorAll<HTMLElement>("[data-diag-card]");
      if (cards.length === 0) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: root,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const effectiveSignals = simulateFixed ? ALL_FIXED_SIGNALS : signals;

  const baselineResult = useMemo(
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

  const result = useMemo(
    () =>
      evaluateGeoReadiness({
        domain,
        vertical,
        engines,
        monthlyPagesPublished: simulateFixed
          ? Math.max(monthlyPages, 8)
          : monthlyPages,
        signals: effectiveSignals,
      }),
    [domain, vertical, engines, monthlyPages, effectiveSignals, simulateFixed]
  );

  const potentialResult = useMemo(
    () =>
      evaluateGeoReadiness({
        domain,
        vertical,
        engines,
        monthlyPagesPublished: Math.max(monthlyPages, 8),
        signals: ALL_FIXED_SIGNALS,
      }),
    [domain, vertical, engines, monthlyPages]
  );

  const remediableGain = Math.max(
    0,
    potentialResult.overallScore - baselineResult.overallScore
  );
  const missingSignalsCount = SIGNAL_SPECS.filter(
    (s) => !effectiveSignals[s.key]
  ).length;
  const verifiedShare = Math.max(8, 100 - result.estimatedLeakageRisk);

  const triggerScanSweep = () => {
    if (scanTimerRef.current) clearTimeout(scanTimerRef.current);
    setIsScanning(true);
    scanTimerRef.current = setTimeout(() => {
      setIsScanning(false);
    }, 680);
  };

  const applyVerticalPreset = (key: VerticalKey) => {
    const preset = VERTICAL_PRESETS[key];
    setVertical(key);
    setSimulateFixed(false);
    setMonthlyPages(preset.monthlyPages);
    setSignals(preset.signals);
    if (
      !domain.trim() ||
      Object.values(VERTICAL_PRESETS).some((p) => p.sampleDomain === domain)
    ) {
      setDomain(preset.sampleDomain);
    }
    triggerScanSweep();
  };

  const toggleEngine = (id: string) => {
    setEngines((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const toggleSignal = (key: keyof ReadinessSignals) => {
    setSimulateFixed(false);
    setSignals((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleDomainScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = domain
      .trim()
      .replace(/^https?:\/\//, "")
      .replace(/\/.*$/, "");
    setDomain(cleaned || "yourdomain.com");
    triggerScanSweep();
    toast.success(
      `Simulated readiness profile updated for ${cleaned || "yourdomain.com"}`
    );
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
          signals: effectiveSignals,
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

  // SVG circular gauge geometry
  const gaugeRadius = 46;
  const gaugeCircumference = 2 * Math.PI * gaugeRadius;
  const gaugeOffset =
    gaugeCircumference - (result.overallScore / 100) * gaugeCircumference;

  return (
    <section
      ref={sectionRef}
      id="geo-diagnostic"
      aria-labelledby="diagnostic-heading"
      className={cn(
        "scroll-mt-28 bg-[var(--color-fog)] text-[var(--color-ink)]",
        compact ? "py-16 md:py-20" : "py-10 md:py-14"
      )}
    >
      <div className="page-frame flex flex-col gap-6 md:gap-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-8 flex flex-col gap-2.5">
            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-[var(--color-pewter)]">
              <span className="size-1.5 rounded-full bg-[var(--color-ember)]" />
              Interactive Retrieval Workbench
            </span>
            <h2
              id="diagnostic-heading"
              className="type-heading-lg text-[var(--color-ink)]"
            >
              AI citation readiness diagnostic
            </h2>
            <p className="text-[16px] leading-[1.5] text-[var(--color-graphite)] max-w-[60ch]">
              Model your domain’s crawler reach, JSON-LD entity clarity, and passage structure across five live AI engines to inspect bottlenecks and projected 90-day gains.
            </p>
          </div>
          {compact && (
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/audit"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--color-ember)] hover:text-[var(--color-ink)] transition-colors"
              >
                <span>Open standalone audit workspace</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          )}
        </div>

        {/* Top Brex Command Bar: Domain Input + Industry Benchmark Presets + Simulate Scan */}
        <div
          data-diag-card
          className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-4 md:p-5 flex flex-col gap-4"
        >
          <form
            onSubmit={handleDomainScanSubmit}
            className="flex flex-col md:flex-row md:items-center gap-3"
          >
            <div className="flex-1 flex items-center h-11 rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] px-3 focus-within:border-[var(--color-ink)] transition-colors">
              <BrandLogo variant="light" showWordmark={false} size="sm" />
              <span className="ml-2.5 mr-1 text-[13px] font-medium text-[var(--color-steel)] select-none">
                https://
              </span>
              <label htmlFor="geo-domain-input" className="sr-only">
                Target domain
              </label>
              <input
                id="geo-domain-input"
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="yourdomain.com"
                className="w-full bg-transparent text-[14px] font-medium text-[var(--color-ink)] placeholder:text-[var(--color-steel)] focus:outline-none"
              />
            </div>

            <Button
              type="submit"
              className="h-11 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00] transition-colors shrink-0"
            >
              <Radar
                className={cn("size-4 mr-1.5", isScanning && "animate-spin")}
              />
              {isScanning ? "Scanning engines..." : "Simulate scan"}
            </Button>
          </form>

          {/* Industry vertical quick-load presets */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--color-fog)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[12px] font-medium text-[var(--color-pewter)] mr-1">
                Benchmark preset:
              </span>
              {(Object.keys(verticalProfiles) as VerticalKey[]).map((key) => {
                const active = vertical === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => applyVerticalPreset(key)}
                    className={cn(
                      "min-h-[32px] px-3 py-1 rounded-[6px] text-[12px] font-medium transition-colors border",
                      active
                        ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                        : "border-[var(--color-mist)] bg-[var(--color-fog)] text-[var(--color-graphite)] hover:text-[var(--color-ink)] hover:bg-[var(--color-paper)]"
                    )}
                  >
                    {verticalProfiles[key].label.split(" & ")[0]}
                  </button>
                );
              })}
            </div>

            {/* Instant +90-day remediation comparison switch */}
            <button
              type="button"
              onClick={() => {
                setSimulateFixed((prev) => !prev);
                triggerScanSweep();
              }}
              aria-pressed={simulateFixed}
              className={cn(
                "min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-[6px] text-[12px] font-semibold border transition-colors",
                simulateFixed
                  ? "border-[var(--color-ember)] bg-[var(--color-ember)] text-[var(--color-paper)]"
                  : "border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
              )}
            >
              {simulateFixed ? (
                <>
                  <RotateCcw className="size-3.5" />
                  <span>Reset to current state</span>
                </>
              ) : (
                <>
                  <Sparkles className="size-3.5 text-[var(--color-ember)]" />
                  <span>
                    Preview +90d fixed state{" "}
                    {remediableGain > 0 ? `(+${remediableGain} pts)` : ""}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Equal-Height Two-Column Precision Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LEFT DECK: Controls (5 cols) */}
          <div
            data-diag-card
            className="lg:col-span-5 h-full rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-6">
              {/* Target Engines */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[var(--color-ink)]">
                    Target answer engines
                  </span>
                  <span className="text-[12px] text-[var(--color-pewter)] tabular-nums">
                    {engines.length} of {siteConfig.aiEngines.length} tracked
                  </span>
                </div>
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
                          "min-h-[36px] inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] border text-[13px] font-medium transition-colors",
                          selected
                            ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                            : "border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-graphite)] hover:border-[var(--color-ink)] hover:text-[var(--color-ink)]"
                        )}
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full",
                            selected
                              ? "bg-[var(--color-ember)]"
                              : "bg-[var(--color-mist)]"
                          )}
                        />
                        <span>{engine.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Six Verifiable Crawl & Authority Switches */}
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[var(--color-ink)]">
                    Retrieval & authority posture
                  </span>
                  <span className="text-[12px] text-[var(--color-pewter)] tabular-nums">
                    {6 - missingSignalsCount}/6 verified
                  </span>
                </div>

                <div className="flex flex-col divide-y divide-[var(--color-fog)] rounded-[12px] border border-[var(--color-mist)] overflow-hidden">
                  {SIGNAL_SPECS.map((ctrl) => {
                    const active = effectiveSignals[ctrl.key];
                    return (
                      <button
                        key={ctrl.key}
                        type="button"
                        role="switch"
                        aria-checked={active}
                        onClick={() => toggleSignal(ctrl.key)}
                        className={cn(
                          "w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors",
                          active
                            ? "bg-[var(--color-paper)] hover:bg-[var(--color-fog)]/60"
                            : "bg-[var(--color-fog)]/55 hover:bg-[var(--color-fog)]"
                        )}
                      >
                        <span className="flex flex-col gap-0.5 min-w-0">
                          <span className="flex items-center gap-2">
                            <span className="text-[13.5px] font-semibold text-[var(--color-ink)] leading-snug">
                              {ctrl.label}
                            </span>
                            <span className="rounded-[6px] bg-[var(--color-fog)] px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-[var(--color-pewter)] shrink-0">
                              +{ctrl.weight}
                            </span>
                          </span>
                          <span className="text-[12px] leading-[1.4] text-[var(--color-graphite)]">
                            {ctrl.hint}
                          </span>
                        </span>

                        {/* Tactile spring toggle pill */}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200",
                            active
                              ? "bg-[var(--color-ember)]"
                              : "bg-[var(--color-mist)]"
                          )}
                        >
                          <motion.span
                            layout
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 34,
                            }}
                            className={cn(
                              "block size-5 rounded-full bg-[var(--color-paper)]",
                              active ? "ml-auto" : "ml-0"
                            )}
                          />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Monthly Editorial Cadence Slider */}
            <div className="rounded-[12px] bg-[var(--color-fog)] p-4 flex flex-col gap-3">
              <div className="flex items-baseline justify-between gap-3">
                <label
                  htmlFor="cadence-slider"
                  className="text-[13px] font-semibold text-[var(--color-ink)]"
                >
                  Monthly answer-first refreshes
                </label>
                <span className="rounded-[6px] bg-[var(--color-paper)] border border-[var(--color-mist)] px-2 py-0.5 text-[12px] font-semibold tabular-nums text-[var(--color-ink)]">
                  {simulateFixed ? Math.max(monthlyPages, 8) : monthlyPages}{" "}
                  pages / mo
                </span>
              </div>
              <Slider
                id="cadence-slider"
                min={0}
                max={12}
                step={1}
                value={[
                  simulateFixed ? Math.max(monthlyPages, 8) : monthlyPages,
                ]}
                onValueChange={(vals) => {
                  setSimulateFixed(false);
                  setMonthlyPages(vals[0] ?? 4);
                }}
                aria-label="Monthly editorial cadence"
              />
              <div className="flex justify-between text-[11px] text-[var(--color-pewter)] tabular-nums">
                <span>0 / mo (Static)</span>
                <span>6 / mo (Growth)</span>
                <span>12 / mo (Enterprise)</span>
              </div>
            </div>
          </div>

          {/* RIGHT INSTRUMENT: Live Telemetry Gauge, Tabs & Audit Request (7 cols) */}
          <div
            data-diag-card
            className="lg:col-span-7 h-full relative overflow-hidden rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 flex flex-col justify-between gap-6"
          >
            {/* Animated Ember Laser Scan Sweep on Trigger */}
            <AnimatePresence>
              {isScanning && !prefersReduced && (
                <motion.div
                  aria-hidden="true"
                  initial={{ x: "-100%", opacity: 0.9 }}
                  animate={{ x: "100%", opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-30 bg-gradient-to-r from-transparent via-[var(--color-ember)]/12 to-transparent border-r-2 border-[var(--color-ember)]"
                />
              )}
            </AnimatePresence>

            <div className="flex flex-col gap-6">
              {/* Top Precision Telemetry Gauge Banner */}
              <div className="rounded-[12px] bg-[var(--color-fog)] p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                {/* Circular Precision SVG Gauge */}
                <div className="sm:col-span-4 flex items-center gap-4">
                  <div className="relative size-[104px] shrink-0">
                    <svg
                      viewBox="0 0 112 112"
                      className="size-full -rotate-90"
                      aria-hidden="true"
                    >
                      <circle
                        cx="56"
                        cy="56"
                        r={gaugeRadius}
                        stroke="#d8dae2"
                        strokeWidth="7"
                        fill="none"
                      />
                      <motion.circle
                        cx="56"
                        cy="56"
                        r={gaugeRadius}
                        stroke="#ff5900"
                        strokeWidth="7"
                        strokeLinecap="round"
                        fill="none"
                        strokeDasharray={gaugeCircumference}
                        initial={false}
                        animate={{ strokeDashoffset: gaugeOffset }}
                        transition={{
                          duration: 0.68,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <GsapNumberCounter
                        value={result.overallScore}
                        className="text-[30px] font-semibold leading-none tracking-[-0.03em] text-[var(--color-ink)]"
                      />
                      <span className="text-[11px] font-medium text-[var(--color-pewter)] mt-1">
                        / 100
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 min-w-0 sm:hidden">
                    <span className="w-fit rounded-[6px] bg-[var(--color-ink)] text-[var(--color-paper)] px-2.5 py-0.5 text-[12px] font-semibold">
                      {result.band}
                    </span>
                    <span className="text-[13px] font-medium text-[var(--color-graphite)] truncate">
                      {domain || "yourdomain.com"}
                    </span>
                  </div>
                </div>

                {/* Middle Status Readout */}
                <div className="hidden sm:flex sm:col-span-4 flex-col gap-2 min-w-0">
                  <span className="w-fit rounded-[6px] bg-[var(--color-ink)] text-[var(--color-paper)] px-2.5 py-1 text-[12px] font-semibold">
                    {result.band}
                  </span>
                  <p className="text-[14px] font-semibold text-[var(--color-ink)] truncate">
                    {domain || "yourdomain.com"}
                  </p>
                  <p className="text-[12px] leading-[1.4] text-[var(--color-graphite)]">
                    {simulateFixed
                      ? "Projected 90-day post-remediation ceiling."
                      : remediableGain > 0
                        ? `+${remediableGain} pts recoverable across ${missingSignalsCount} missing signals.`
                        : "All six core retrieval pillars verified."}
                  </p>
                </div>

                {/* Right Capture vs Leakage Dual Readout */}
                <div className="sm:col-span-4 rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-3.5 flex flex-col gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-baseline justify-between text-[12px]">
                      <span className="text-[var(--color-graphite)]">
                        Citation capture
                      </span>
                      <GsapNumberCounter
                        value={verifiedShare}
                        suffix="%"
                        className="font-semibold text-[var(--color-ink)]"
                      />
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[var(--color-fog)] overflow-hidden">
                      <motion.div
                        initial={false}
                        animate={{ width: `${verifiedShare}%` }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-[var(--color-ink)]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <div className="flex items-baseline justify-between text-[12px]">
                      <span className="text-[var(--color-graphite)]">
                        Leakage risk
                      </span>
                      <GsapNumberCounter
                        value={result.estimatedLeakageRisk}
                        suffix="%"
                        className="font-semibold text-[var(--color-ember)]"
                      />
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[var(--color-fog)] overflow-hidden">
                      <motion.div
                        initial={false}
                        animate={{ width: `${result.estimatedLeakageRisk}%` }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-[var(--color-ember)]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Brex Tab Bar with Single Ember Active Underline */}
              <div
                role="tablist"
                aria-label="Diagnostic inspector views"
                className="flex items-center gap-6 border-b border-[var(--color-mist)]"
              >
                {(
                  [
                    {
                      id: "engines",
                      label: `Engine Matrix (${result.engineBreakdown.length})`,
                    },
                    {
                      id: "signals",
                      label: `Signal Impact (${missingSignalsCount} gaps)`,
                    },
                    {
                      id: "roadmap",
                      label: `90-Day Sprint (${result.priorityActions.length})`,
                    },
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
                        "relative pb-3 text-[14px] font-medium tracking-[-0.01em] transition-colors whitespace-nowrap",
                        selected
                          ? "text-[var(--color-ink)] font-semibold"
                          : "text-[var(--color-pewter)] hover:text-[var(--color-ink)]"
                      )}
                    >
                      {tab.label}
                      {selected && (
                        <motion.span
                          layoutId="diagnostic-tab-underline"
                          transition={{
                            duration: 0.25,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[var(--color-ember)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tab Content Stage */}
              <div className="min-h-[300px]">
                <AnimatePresence mode="wait">
                  {activeTab === "engines" && (
                    <motion.div
                      key="engines"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-3"
                    >
                      {result.engineBreakdown.map((eng) => (
                        <div
                          key={eng.id}
                          className="rounded-[12px] border border-[var(--color-fog)] bg-[var(--color-fog)]/55 px-4 py-3 flex flex-col gap-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[14px] font-semibold text-[var(--color-ink)]">
                                {eng.name}
                              </span>
                              <span className="rounded-[6px] bg-[var(--color-paper)] border border-[var(--color-mist)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-pewter)]">
                                {eng.crawler}
                              </span>
                            </div>
                            <GsapNumberCounter
                              value={eng.readiness}
                              suffix="%"
                              className="text-[14px] font-semibold text-[var(--color-ink)]"
                            />
                          </div>

                          <div className="h-1.5 w-full rounded-full bg-[#dfe1e8] overflow-hidden">
                            <motion.div
                              initial={false}
                              animate={{ width: `${eng.readiness}%` }}
                              transition={{
                                duration: 0.45,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className={cn(
                                "h-full rounded-full",
                                eng.readiness >= 75
                                  ? "bg-[var(--color-ink)]"
                                  : "bg-[var(--color-ember)]"
                              )}
                            />
                          </div>

                          <p className="text-[12.5px] leading-[1.43] text-[var(--color-graphite)]">
                            {eng.bottleneck}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeTab === "signals" && (
                    <motion.div
                      key="signals"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      {SIGNAL_SPECS.map((spec) => {
                        const active = effectiveSignals[spec.key];
                        return (
                          <button
                            key={spec.key}
                            type="button"
                            onClick={() => toggleSignal(spec.key)}
                            className={cn(
                              "rounded-[12px] border p-4 text-left flex flex-col justify-between gap-3 transition-colors",
                              active
                                ? "border-[var(--color-mist)] bg-[var(--color-paper)]"
                                : "border-[var(--color-ember)]/50 bg-[var(--color-fog)] hover:bg-[var(--color-paper)]"
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13.5px] font-semibold text-[var(--color-ink)]">
                                {spec.shortLabel}
                              </span>
                              <span
                                className={cn(
                                  "rounded-[6px] px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                                  active
                                    ? "bg-[var(--color-fog)] text-[var(--color-ink)]"
                                    : "bg-[var(--color-ember)] text-[var(--color-paper)]"
                                )}
                              >
                                {active ? "Verified" : `Fix +${spec.weight} pts`}
                              </span>
                            </div>
                            <p className="text-[12px] leading-[1.43] text-[var(--color-graphite)]">
                              {spec.hint}
                            </p>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}

                  {activeTab === "roadmap" && (
                    <motion.div
                      key="roadmap"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-3"
                    >
                      {result.priorityActions.map((action, idx) => (
                        <div
                          key={action.title}
                          className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-4 flex flex-col gap-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[14px] font-semibold text-[var(--color-ink)]">
                              0{idx + 1}. {action.title}
                            </span>
                            <div className="flex items-center gap-1.5">
                              <span className="rounded-[6px] bg-[var(--color-fog)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-ink)] tabular-nums">
                                {action.timeframe}
                              </span>
                              <span
                                className={cn(
                                  "rounded-[6px] px-2 py-0.5 text-[11px] font-semibold",
                                  action.impact === "High"
                                    ? "bg-[var(--color-ember)]/12 text-[var(--color-ember)]"
                                    : "bg-[var(--color-fog)] text-[var(--color-graphite)]"
                                )}
                              >
                                {action.impact} impact
                              </span>
                            </div>
                          </div>
                          <p className="text-[13px] leading-[1.45] text-[var(--color-graphite)]">
                            {action.reason}
                          </p>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Brex Email Capture Bar */}
            <div className="rounded-[12px] bg-[var(--color-fog)] p-4 md:p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[14px] font-semibold text-[var(--color-ink)]">
                  Recommended program: {result.recommendedPackage}
                </span>
                <span className="text-[12px] text-[var(--color-pewter)]">
                  250 live buyer prompts · 1-day turnaround
                </span>
              </div>

              {submittedRef ? (
                <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-3.5 flex items-center gap-3 text-[13.5px] text-[var(--color-ink)]">
                  <span className="size-6 rounded-full bg-[var(--color-ember)] text-[var(--color-paper)] flex items-center justify-center shrink-0">
                    <Check className="size-3.5" />
                  </span>
                  <span>
                    Audit brief logged (Ref{" "}
                    <strong className="tabular-nums font-semibold">
                      {submittedRef}
                    </strong>
                    ). Our retrieval engineering team replies within one business day.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleAuditRequest}
                  className="flex flex-col sm:flex-row gap-2"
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
                    placeholder="Enter work email for the live 250-prompt baseline"
                    className="h-11 rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-mist)] text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-steel)] focus-visible:ring-2 focus-visible:ring-[var(--color-ember)]"
                  />
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="h-11 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00] shrink-0"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="size-4 mr-1.5 animate-spin" />
                        Sending
                      </>
                    ) : (
                      <>
                        <span>Request baseline</span>
                        <ArrowRight className="size-4 ml-1.5" />
                      </>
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
