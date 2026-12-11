export type VerticalKey = "b2b-saas" | "fintech" | "ecommerce" | "healthcare" | "services";

export interface ReadinessSignals {
  ssrHtml: boolean;
  aiCrawlersOpen: boolean;
  connectedSchema: boolean;
  answerFirstPages: boolean;
  thirdPartyConsensus: boolean;
  originalResearch: boolean;
}

export interface DiagnosticInput {
  domain: string;
  vertical: VerticalKey;
  engines: string[];
  monthlyPagesPublished: number;
  signals: ReadinessSignals;
}

export interface EngineExposure {
  id: string;
  name: string;
  crawler: string;
  readiness: number;
  bottleneck: string;
}

export interface DiagnosticResult {
  overallScore: number;
  band: "Early Foundation" | "Retrievable, Under-Cited" | "Competitive" | "Citation Leader";
  estimatedLeakageRisk: number;
  engineBreakdown: EngineExposure[];
  priorityActions: { title: string; impact: "High" | "Medium"; timeframe: string; reason: string }[];
  recommendedPackage: "AI Visibility Audit" | "Growth GEO Retainer" | "Enterprise Citation Program";
}

export const verticalProfiles: Record<
  VerticalKey,
  { label: string; baselineDifficulty: number; topSourceType: string }
> = {
  "b2b-saas": {
    label: "B2B SaaS & Infrastructure",
    baselineDifficulty: 8,
    topSourceType: "Technical docs, G2 comparisons, and architecture benchmarks",
  },
  fintech: {
    label: "Fintech & Payments",
    baselineDifficulty: 12,
    topSourceType: "Regulatory disclosures, verified authorship, and financial press",
  },
  ecommerce: {
    label: "Ecommerce & Direct Brands",
    baselineDifficulty: 6,
    topSourceType: "Structured Product/Offer schema and independent buying guides",
  },
  healthcare: {
    label: "Healthcare & Diagnostics",
    baselineDifficulty: 14,
    topSourceType: "Clinician-reviewed reference pages and peer-reviewed citations",
  },
  services: {
    label: "B2B Advisory & Services",
    baselineDifficulty: 7,
    topSourceType: "Primary benchmark reports, case blueprints, and clear pricing scope",
  },
};

export function evaluateGeoReadiness(input: DiagnosticInput): DiagnosticResult {
  const s = input.signals;
  let raw = 14;
  if (s.ssrHtml) raw += 16;
  if (s.aiCrawlersOpen) raw += 16;
  if (s.connectedSchema) raw += 14;
  if (s.answerFirstPages) raw += 16;
  if (s.thirdPartyConsensus) raw += 14;
  if (s.originalResearch) raw += 10;

  const cadenceBoost = Math.min(6, Math.floor(input.monthlyPagesPublished / 2));
  const difficultyAdjustment = Math.round((verticalProfiles[input.vertical].baselineDifficulty - 8) * 0.6);
  const overallScore = Math.max(12, Math.min(96, raw + cadenceBoost - difficultyAdjustment));

  const band: DiagnosticResult["band"] =
    overallScore < 40
      ? "Early Foundation"
      : overallScore < 64
        ? "Retrievable, Under-Cited"
        : overallScore < 82
          ? "Competitive"
          : "Citation Leader";

  const estimatedLeakageRisk = Math.max(
    8,
    Math.min(78, 62 - (s.connectedSchema ? 16 : 0) - (s.thirdPartyConsensus ? 20 : 0) - (s.originalResearch ? 12 : 0))
  );

  const engineMeta: Record<string, { name: string; crawler: string; calc: () => { score: number; note: string } }> = {
    chatgpt: {
      name: "ChatGPT Search",
      crawler: "OAI-SearchBot",
      calc: () => {
        const score = Math.min(
          98,
          Math.max(
            10,
            (s.aiCrawlersOpen ? 30 : 8) +
              (s.ssrHtml ? 20 : 6) +
              (s.thirdPartyConsensus ? 24 : 8) +
              (s.answerFirstPages ? 16 : 6)
          )
        );
        const note = !s.aiCrawlersOpen
          ? "Verify OAI-SearchBot access in robots.txt and edge WAF rules."
          : !s.thirdPartyConsensus
            ? "Models cross-check independent press and review profiles before recommending."
            : "Strong technical reach; expand original comparison tables to raise share.";
        return { score, note };
      },
    },
    aio: {
      name: "Google AI Overviews",
      crawler: "Googlebot",
      calc: () => {
        const score = Math.min(
          98,
          Math.max(
            12,
            (s.ssrHtml ? 24 : 8) +
              (s.answerFirstPages ? 28 : 8) +
              (s.connectedSchema ? 22 : 6) +
              (s.originalResearch ? 16 : 6)
          )
        );
        const note = !s.answerFirstPages
          ? "Opening sections need concise 45–65 word direct answers and scannable tables."
          : !s.connectedSchema
            ? "Connect Article, FAQPage, and Person schema with verified author credentials."
            : "Well structured for extraction; monitor freshness decay quarterly.";
        return { score, note };
      },
    },
    perplexity: {
      name: "Perplexity",
      crawler: "PerplexityBot",
      calc: () => {
        const score = Math.min(
          98,
          Math.max(
            10,
            (s.aiCrawlersOpen ? 28 : 6) +
              (s.originalResearch ? 26 : 8) +
              (s.answerFirstPages ? 22 : 8) +
              (s.ssrHtml ? 16 : 6)
          )
        );
        const note = !s.originalResearch
          ? "Perplexity strongly favors original statistics, dated benchmarks, and clean tables."
          : !s.aiCrawlersOpen
            ? "Check PerplexityBot HTTP 200 logs to ensure zero CDN rate limiting."
            : "Ready for numbered inline citations across commercial queries.";
        return { score, note };
      },
    },
    claude: {
      name: "Claude Web Search",
      crawler: "ClaudeBot",
      calc: () => {
        const score = Math.min(
          98,
          Math.max(
            12,
            (s.answerFirstPages ? 24 : 8) +
              (s.originalResearch ? 24 : 8) +
              (s.thirdPartyConsensus ? 22 : 8) +
              (s.connectedSchema ? 18 : 6)
          )
        );
        const note = !s.originalResearch
          ? "Claude rewards transparent methodology, neutral trade-offs, and named sources."
          : "Strong depth; publish llms.txt to guide agentic retrieval to canonical docs.";
        return { score, note };
      },
    },
    gemini: {
      name: "Google Gemini",
      crawler: "Google-Extended",
      calc: () => {
        const score = Math.min(
          98,
          Math.max(
            12,
            (s.connectedSchema ? 28 : 8) +
              (s.thirdPartyConsensus ? 24 : 8) +
              (s.ssrHtml ? 22 : 8) +
              (s.answerFirstPages ? 16 : 6)
          )
        );
        const note = !s.connectedSchema
          ? "Entity clarity depends heavily on unified Organization and sameAs JSON-LD."
          : "Solid entity alignment; reinforce structured product and pricing specifications.";
        return { score, note };
      },
    },
  };

  const selectedEngines = input.engines.length > 0 ? input.engines : ["chatgpt", "aio", "perplexity"];
  const engineBreakdown: EngineExposure[] = selectedEngines
    .filter((id) => Boolean(engineMeta[id]))
    .map((id) => {
      const meta = engineMeta[id];
      const computed = meta.calc();
      return {
        id,
        name: meta.name,
        crawler: meta.crawler,
        readiness: computed.score,
        bottleneck: computed.note,
      };
    });

  const priorityActions: DiagnosticResult["priorityActions"] = [];
  if (!s.aiCrawlersOpen) {
    priorityActions.push({
      title: "Unblock search retrieval bots & publish llms.txt",
      impact: "High",
      timeframe: "Weeks 1–2",
      reason: "Separate OAI-SearchBot and PerplexityBot from training policies and verify zero CDN/WAF challenges.",
    });
  }
  if (!s.ssrHtml) {
    priorityActions.push({
      title: "Deliver core copy and pricing tables in SSR HTML",
      impact: "High",
      timeframe: "Weeks 1–3",
      reason: "AI retrieval crawlers frequently skip client-hydrated tabs and JS-injected pricing matrices.",
    });
  }
  if (!s.answerFirstPages) {
    priorityActions.push({
      title: "Rewrite top 20 commercial pages into answer-first structures",
      impact: "High",
      timeframe: "Weeks 2–5",
      reason: "Place clear definitions, verifiable trade-offs, and structured FAQ blocks inside the opening passages.",
    });
  }
  if (!s.connectedSchema) {
    priorityActions.push({
      title: "Deploy connected @graph JSON-LD across entities and authors",
      impact: "Medium",
      timeframe: "Weeks 2–4",
      reason: "Link Organization, Service/Product, Article, and credentialed Person nodes using persistent @id URIs.",
    });
  }
  if (!s.thirdPartyConsensus) {
    priorityActions.push({
      title: "Close third-party citation gaps across review hubs and trade press",
      impact: "High",
      timeframe: "Weeks 4–12",
      reason: `For ${verticalProfiles[input.vertical].label}, LLMs heavily weigh ${verticalProfiles[input.vertical].topSourceType}.`,
    });
  }
  if (!s.originalResearch) {
    priorityActions.push({
      title: "Publish a primary benchmark study with extractable tables",
      impact: "Medium",
      timeframe: "Weeks 6–10",
      reason: "Unique, dated datasets turn citation leakage into explicit source attribution.",
    });
  }

  if (priorityActions.length < 3) {
    priorityActions.push({
      title: "Establish bi-weekly 250-prompt Share of Model monitoring",
      impact: "Medium",
      timeframe: "Ongoing",
      reason: "Detect citation drift and freshness decay before competitors claim high-intent buyer prompts.",
    });
  }

  const recommendedPackage: DiagnosticResult["recommendedPackage"] =
    overallScore < 50
      ? "AI Visibility Audit"
      : input.monthlyPagesPublished >= 8 || input.engines.length >= 4
        ? "Enterprise Citation Program"
        : "Growth GEO Retainer";

  return {
    overallScore,
    band,
    estimatedLeakageRisk,
    engineBreakdown,
    priorityActions: priorityActions.slice(0, 4),
    recommendedPackage,
  };
}
