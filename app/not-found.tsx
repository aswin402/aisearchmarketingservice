import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="min-h-[75svh] flex items-center pt-28 pb-24 bg-[var(--bg)]">
      <div className="page-frame flex flex-col gap-6 max-w-[44rem]">
        <span className="text-[15px] font-medium text-[var(--accent-brand)] tabular-nums">
          404 · Page Not Found
        </span>
        <h1 className="font-display font-extrabold leading-[0.94] tracking-[-0.035em] text-[clamp(2.4rem,5.5vw,4.8rem)] text-[var(--ink)]">
          This URL has no canonical document
        </h1>
        <p className="text-[18px] text-[var(--muted-ink)] leading-relaxed">
          The page you requested may have been consolidated or moved. Return to our homepage, inspect our editorial blog, or browse our plain-text directory at /llms.txt.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <Button
            asChild
            className="h-12 px-7 rounded-none bg-[var(--accent-brand)] text-[var(--accent-ink)] font-medium hover:bg-[var(--ink)] hover:text-[var(--bg)]"
          >
            <Link href="/">Return Home</Link>
          </Button>
          <Button
            asChild
            variant="secondary"
            className="h-12 px-7 rounded-none bg-[var(--surface)] text-[var(--ink)] font-medium hover:bg-[var(--surface-raised)]"
          >
            <Link href="/blog">Browse Field Guides</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
