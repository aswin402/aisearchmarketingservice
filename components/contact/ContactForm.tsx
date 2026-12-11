"use client";

import React, { useState } from "react";
import { Loader2 } from "lucide-react";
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
      toast.success("Inquiry received. A managing partner replies within one business day.");
    } catch {
      toast.error("Network error while sending inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (ticketId) {
    return (
      <div className="bg-[var(--surface)] p-8 md:p-10 flex flex-col gap-4">
        <span className="text-[14px] font-medium text-[var(--accent-brand)] tabular-nums">
          Confirmed · Reference {ticketId}
        </span>
        <h2 className="font-display text-[28px] font-bold text-[var(--ink)]">
          We received your brief for {companyDomain}
        </h2>
        <p className="text-[16px] leading-relaxed text-[var(--muted-ink)] max-w-[52ch]">
          Before our kickoff call, we run a quick crawl and schema sanity check on your domain so we bring real observations rather than a generic sales deck.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--surface)] p-7 md:p-10 flex flex-col gap-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className="text-[14px] font-medium text-[var(--ink)]">
            Full name
          </label>
          <Input
            id="contact-name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="h-11 rounded-none bg-[var(--bg)] border-0 text-[var(--ink)] placeholder:text-[var(--muted-ink)]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className="text-[14px] font-medium text-[var(--ink)]">
            Work email
          </label>
          <Input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="h-11 rounded-none bg-[var(--bg)] border-0 text-[var(--ink)] placeholder:text-[var(--muted-ink)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-domain" className="text-[14px] font-medium text-[var(--ink)]">
            Primary website domain
          </label>
          <Input
            id="contact-domain"
            required
            value={companyDomain}
            onChange={(e) => setCompanyDomain(e.target.value)}
            placeholder="company.com"
            className="h-11 rounded-none bg-[var(--bg)] border-0 text-[var(--ink)] placeholder:text-[var(--muted-ink)]"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-scope" className="text-[14px] font-medium text-[var(--ink)]">
            Engagement scope
          </label>
          <select
            id="contact-scope"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
            className="h-11 px-3 bg-[var(--bg)] text-[var(--ink)] text-[15px] border-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-brand)]"
          >
            {SCOPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-attribution" className="text-[14px] font-medium text-[var(--ink)]">
          How did you first hear about us? (Optional: ChatGPT, Perplexity, Google, colleague)
        </label>
        <Input
          id="contact-attribution"
          value={attributionSource}
          onChange={(e) => setAttributionSource(e.target.value)}
          placeholder="ChatGPT Search, Perplexity, Google search, LinkedIn..."
          className="h-11 rounded-none bg-[var(--bg)] border-0 text-[var(--ink)] placeholder:text-[var(--muted-ink)]"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-notes" className="text-[14px] font-medium text-[var(--ink)]">
          Priority buyer prompts, competitors, or technical constraints
        </label>
        <Textarea
          id="contact-notes"
          required
          rows={5}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us which commercial categories matter most, which competitors currently dominate AI answers, and your stack (Next.js, Webflow, Shopify, custom docs)..."
          className="rounded-none bg-[var(--bg)] border-0 text-[var(--ink)] placeholder:text-[var(--muted-ink)]"
        />
      </div>

      <Button
        type="submit"
        disabled={submitting}
        className="h-12 px-8 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium text-[15px] hover:bg-[var(--ink)] hover:text-[var(--bg)] w-fit"
      >
        {submitting ? (
          <>
            <Loader2 data-icon="inline-start" className="animate-spin" />
            Sending brief
          </>
        ) : (
          "Send Scope Request"
        )}
      </Button>
    </form>
  );
}
