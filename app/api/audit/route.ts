import { NextResponse } from "next/server";
import { z } from "zod";
import { evaluateGeoReadiness } from "@/lib/audit-engine";

const auditSchema = z.object({
  domain: z.string().trim().min(3, "Please enter a valid domain.").max(180),
  email: z.string().trim().email("Please enter a valid work email."),
  vertical: z.enum([
    "b2b-saas",
    "fintech",
    "ecommerce",
    "healthcare",
    "services",
  ]),
  engines: z.array(z.string()).min(1).max(6),
  monthlyPagesPublished: z.number().int().min(0).max(50),
  signals: z.object({
    ssrHtml: z.boolean(),
    aiCrawlersOpen: z.boolean(),
    connectedSchema: z.boolean(),
    answerFirstPages: z.boolean(),
    thirdPartyConsensus: z.boolean(),
    originalResearch: z.boolean(),
  }),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = auditSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid diagnostic payload.",
        },
        { status: 400 }
      );
    }

    const diagnostic = evaluateGeoReadiness(parsed.data);
    const referenceId = `GEO-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        domain: parsed.data.domain,
        overallScore: diagnostic.overallScore,
        recommendedPackage: diagnostic.recommendedPackage,
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to parse request JSON." },
      { status: 400 }
    );
  }
}
