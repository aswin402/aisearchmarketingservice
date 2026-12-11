import type { Metadata, Viewport } from "next";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollProgressBar } from "@/components/motion/ScrollPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildOrganizationGraph } from "@/lib/seo";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#161c1a",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Generative Engine & Answer Engine Optimization`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "AI search marketing service",
    "Generative Engine Optimization",
    "GEO agency",
    "Answer Engine Optimization",
    "AEO services",
    "ChatGPT Search optimization",
    "Perplexity SEO",
    "Google AI Overviews optimization",
    "Share of Model tracking",
    "llms.txt architecture",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Earn Verifiable AI Search Citations`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-ai-search.jpg",
        width: 1600,
        height: 900,
        alt: "AI Search Marketing Service optical retrieval engine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Generative Engine & Answer Engine Optimization`,
    description: siteConfig.description,
    images: ["/images/hero-ai-search.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full antialiased",
        syne.variable,
        dmSans.variable
      )}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--ink)] font-sans">
        <JsonLd data={buildOrganizationGraph()} />
        <Providers>
          <ScrollProgressBar />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[var(--accent-brand)] focus:text-[var(--accent-ink)] focus:px-4 focus:py-2 focus:font-medium"
          >
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
