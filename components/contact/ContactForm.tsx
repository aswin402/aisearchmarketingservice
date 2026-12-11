"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContactFormProps {
  defaultScope?: string;
}

const SCOPE_OPTIONS = [
  "AI Visibility Audit ($3,500 · 3 weeks)",
  "Growth GEO Retainer ($6,500/mo)",
  "Enterprise Citation Program ($14,000/mo)",
  "Technical AI SEO & Schema Review",
  "Original Research / Editorial Operations",
];

export function ContactForm({ defaultScope }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyDomain, setCompanyDomain] = useState("");
  const [scope, setScope] = useState(defaultScope || SCOPE_OPTIONS[0]);
  const [attributionSource, setAttributionSource] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [ticketId, setTicketId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          companyDomain,
          scope,
          attributionSource,
          notes,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        toast.error(payload.error || "Please check all required fields.");
        return;
      }
      setTicketId(payload.ticketId);
      toast.success(
        "Inquiry received. A managing partner replies within one business day."
      );
    } catch {
      toast.error("Network error while sending inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (ticketId) {
    return (
      <div className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-fog)] p-8 flex flex-col gap-4">
        <div className="flex items-center gap-2.5">
          <span className="size-6 rounded-full bg-[var(--color-ember)] text-[var(--color-paper)] flex items-center justify-center">
            <Check className="size-3.5" />
          </span>
          <span className="text-[13px] font-semibold text-[var(--color-ink)] tabular-nums">
            Confirmed · Reference {ticketId}
          </span>
        </div>
        <h2 className="type-heading-sm text-[var(--color-ink)]">
          We received your brief for {companyDomain}
        </h2>
        <p className="text-[15px] leading-[1.55] text-[var(--color-graphite)] max-w-[54ch]">
          Before our kickoff call, we run a quick crawl and schema sanity check on your domain so we bring real observations rather than a generic sales deck.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[12px] border border-[var(--color-mist)] bg-[var(--color-paper)] p-6 md:p-8 flex flex-col gap-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="text-[13px] font-semibold text-[var(--color-ink)]"
          >
            Full name
          </label>
          <Input
            id="contact-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="h-11 rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-mist)] text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-steel)] focus-visible:ring-2 focus-visible:ring-[var(--color-ember)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-email"
            className="text-[13px] font-semibold text-[var(--color-ink)]"
          >
            Work email
          </label>
          <Input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="h-11 rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-mist)] text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-steel)] focus-visible:ring-2 focus-visible:ring-[var(--color-ember)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-domain"
            className="text-[13px] font-semibold text-[var(--color-ink)]"
          >
            Primary website domain
          </label>
          <Input
            id="contact-domain"
            required
            value={companyDomain}
            onChange={(e) => setCompanyDomain(e.target.value)}
            placeholder="company.com"
            className="h-11 rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-mist)] text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-steel)] focus-visible:ring-2 focus-visible:ring-[var(--color-ember)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-scope"
            className="text-[13px] font-semibold text-[var(--color-ink)]"
          >
            Engagement scope
          </label>
          <select
            id="contact-scope"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            className="h-11 px-3 rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-mist)] text-[var(--color-ink)] text-[14px] focus-visible:outline-2 focus-visible:outline-[var(--color-ember)]"
          >
            {SCOPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-attribution"
          className="text-[13px] font-semibold text-[var(--color-ink)]"
        >
          How did you first hear about us? (Optional)
        </label>
        <Input
          id="contact-attribution"
          value={attributionSource}
          onChange={(e) => setAttributionSource(e.target.value)}
          placeholder="ChatGPT Search, Perplexity, Google search, LinkedIn..."
          className="h-11 rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-mist)] text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-steel)] focus-visible:ring-2 focus-visible:ring-[var(--color-ember)]"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="contact-notes"
          className="text-[13px] font-semibold text-[var(--color-ink)]"
        >
          Priority buyer prompts, competitors, or technical constraints
        </label>
        <Textarea
          id="contact-notes"
          required
          rows={5}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us which commercial categories matter most, which competitors currently dominate AI answers, and your stack (Next.js, Webflow, Shopify, custom docs)..."
          className="rounded-[12px] bg-[var(--color-paper)] border border-[var(--color-mist)] text-[14px] text-[var(--color-ink)] placeholder:text-[var(--color-steel)] focus-visible:ring-2 focus-visible:ring-[var(--color-ember)]"
        />
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="h-11 px-6 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00] w-fit"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 mr-1.5 animate-spin" />
            Sending brief
          </>
        ) : (
          <>
            <span>Send scope request</span>
            <ArrowRight className="size-4 ml-1.5" />
          </>
        )}
      </Button>
    </form>
  );
}
