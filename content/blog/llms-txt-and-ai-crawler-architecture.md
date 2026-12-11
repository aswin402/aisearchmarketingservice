---
title: "Configuring robots.txt, OAI-SearchBot, PerplexityBot, and llms.txt Without Hurting Crawl Budget"
description: "An engineering specification for managing AI search bots separately from model training crawlers, verifying server logs, and maintaining a clean dynamic llms.txt."
tldr: "Separating live AI search retrieval bots (OAI-SearchBot, PerplexityBot) from training scrapers (GPTBot, CCBot) lets teams earn inline search citations while keeping legal control over model training. Pair clean robots.txt directives with server-rendered HTML and a dynamically generated /llms.txt index."
publishedAt: "2026-11-16"
updatedAt: "2026-12-09"
authorSlug: "elena-kovacs"
category: "Technical AI SEO"
tags: ["robots.txt", "llms.txt", "OAI-SearchBot", "PerplexityBot", "Technical SEO"]
coverImage: "/images/ai-pillar-crawler.jpg"
coverAlt: "Rhythmic dark anodized aluminum architectural louvers receding in clean linear perspective"
featured: true
faq:
  - question: "If we block GPTBot, do we disappear from ChatGPT Search?"
    answer: "No. OpenAI operates OAI-SearchBot specifically for live ChatGPT Search indexing and citations, separate from GPTBot used for foundation model training."
  - question: "Where should llms.txt live and what format should it use?"
    answer: "Serve it at the domain root (/llms.txt) with Content-Type text/plain; charset=utf-8 using clean Markdown headings and bullet links with concise one-line descriptions."
---

## Why accidental crawler blocks are the most common GEO failure

Across our technical audits, nearly one in three B2B domains unknowingly blocks or throttles at least one major AI search bot. The culprit is rarely an intentional policy decision—it is usually a default Cloudflare bot-management toggle, a blanket `Disallow` copied from an old compliance memo, or aggressive rate limiting triggered during a documentation crawl.

## Separating search retrieval bots from training crawlers

Legal and security teams rightly ask whether opening a website to AI search means donating proprietary prose to base model pre-training. Major AI platforms now expose separate user-agent strings so you can govern retrieval independently of training.

| User-Agent | Operator | Primary Function | Typical Growth Policy |
| --- | --- | --- | --- |
| `OAI-SearchBot` | OpenAI | Live indexing for ChatGPT Search citations | **Allow** |
| `ChatGPT-User` | OpenAI | On-demand user-triggered browsing fetches | **Allow** |
| `GPTBot` | OpenAI | Foundation model training corpus | Policy dependent |
| `PerplexityBot` | Perplexity | Live search index and inline citations | **Allow** |
| `ClaudeBot` | Anthropic | Search and research retrieval | **Allow** (or selective) |
| `Googlebot` | Google | Search index + Google AI Overviews | **Allow** |
| `Google-Extended` | Google | Gemini / Vertex AI model training control | Policy dependent |

### Sample clean robots.txt configuration

```txt
User-agent: Googlebot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

# Optional: control training independently of search visibility
User-agent: GPTBot
Allow: /

Sitemap: https://aisearchmarketingservice.com/sitemap.xml
```

Always verify your edge CDN and WAF logs after publishing changes. A permissive `robots.txt` does nothing if your edge firewall silently returns an HTTP 403 challenge page to verified bot IP ranges.

## Designing a dynamic `/llms.txt` that stays accurate

Static hand-edited `/llms.txt` files rot within two months as product teams launch new features and rename routes. In Next.js App Router, generate `/llms.txt` directly from your canonical service, blog, research, and documentation data modules via a route handler (`app/llms.txt/route.ts`).

Keep the structure disciplined:
- **H1 title:** Exact canonical brand name
- **Blockquote summary:** Two plain sentences stating what the company does, who it serves, and primary geography
- **Curated H2 groups:** Core Services, Original Research, Technical Documentation, Comparisons, and Contact
- **Concise descriptions:** One concrete sentence per link—never marketing slogans

## Four crawl-hygiene checks to run quarterly

1. **Raw HTML parity:** Compare `curl` HTML word count against rendered browser DOM word count on pricing, docs, and blog templates. Keep parity above 90%.
2. **HTTP status distribution:** Inspect server access logs filtered by `OAI-SearchBot`, `PerplexityBot`, and `ClaudeBot`. Flag any spike in 403, 429, or 5xx responses.
3. **Canonical hygiene:** Ensure UTM parameters, filter queries, and pagination routes resolve cleanly to canonical URLs without redirect chains.
4. **Payload discipline:** Strip giant inline SVG blobs and bloated hydration JSON from marketing routes so bots reach main `<article>` content within the first 100 KB.
