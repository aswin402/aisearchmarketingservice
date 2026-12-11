import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="min-h-[70svh] flex items-center py-20 bg-[var(--color-paper)]">
      <div className="page-frame flex flex-col gap-5 max-w-[44rem]">
        <span className="w-fit rounded-[6px] bg-[var(--color-fog)] border border-[var(--color-mist)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--color-ink)] tabular-nums">
          404 · Page Not Found
        </span>
        <h1 className="font-flecha-display text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.06] tracking-[-0.03em] text-[var(--color-ink)]">
          This URL has no canonical document
        </h1>
        <p className="text-[17px] text-[var(--color-graphite)] leading-[1.55]">
          The page you requested may have been consolidated or moved. Return to our homepage, inspect our editorial blog, or browse our plain-text directory at /llms.txt.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button
            asChild
            className="h-11 px-5 rounded-[12px] bg-[var(--color-ember)] text-[var(--color-paper)] font-semibold text-[14px] hover:bg-[#e04f00]"
          >
            <Link href="/">
              <span>Return home</span>
              <ArrowRight className="size-4 ml-1.5" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 px-5 rounded-[12px] border-[var(--color-mist)] bg-[var(--color-paper)] text-[var(--color-ink)] font-semibold text-[14px] hover:bg-[var(--color-fog)]"
          >
            <Link href="/blog">Browse field guides</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
