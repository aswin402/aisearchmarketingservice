import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ScrollProgressBar } from "@/components/motion/ScrollPrimitives";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildOrganizationGraph } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const flechaSubstitute = Newsreader({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-flecha",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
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
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    title: siteConfig.shortName,
  },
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
        alt: "AI Search Marketing Service precision optical retrieval workbench",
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
        inter.variable,
        flechaSubstitute.variable
      )}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-paper)] text-[var(--color-ink)] font-sans">
        <JsonLd data={buildOrganizationGraph()} />
        <Providers>
          <ScrollProgressBar />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-[12px] focus:bg-[var(--color-ember)] focus:text-[var(--color-paper)] focus:px-4 focus:py-2 focus:font-semibold"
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
