import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please provide your name.").max(120),
  email: z.string().trim().email("Please provide a valid work email."),
  companyDomain: z
    .string()
    .trim()
    .min(3, "Please provide your website domain.")
    .max(180),
  scope: z.string().trim().min(2).max(100),
  attributionSource: z.string().trim().max(240).optional(),
  notes: z.string().trim().min(10, "Share a brief note on your goals.").max(2500),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid inquiry details." },
        { status: 400 }
      );
    }

    const ticketId = `INQ-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json(
      {
        ok: true,
        ticketId,
        receivedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to parse contact request." },
      { status: 400 }
    );
  }
}
