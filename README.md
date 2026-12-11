# AI Search Marketing Service (`aisearchmarketingservice.com`)

Production web platform for **AI Search Marketing Service** — a Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) consultancy built with **Next.js 16**, **TypeScript**, **Bun**, **Tailwind CSS v4**, **shadcn/ui**, **Framer Motion**, and **Lenis**.

## Architecture Highlights

- **100% Data-Driven & File-System Content Engine (`content/` + `data/`)**: Zero hardcoded prose inside page components.
  - `content/blog/` — 8 human-edited GEO, AEO, technical crawler, JSON-LD, and attribution field guides
  - `content/research/` — 3 original multi-engine AI citation benchmark reports
  - `content/case-studies/` — 4 representative industry architecture blueprints
  - `data/` — Strongly typed configs for site identity, 6 services, 4 industry vertical playbooks, 3 side-by-side comparison guides, 16 glossary definitions, pricing tiers, author credentials, and homepage copy
- **60-30-10 Design System (`app/globals.css`)**:
  - **60% Dominant Ground**: Obsidian Green-Black (`#161c1a`)
  - **30% Structural Surfaces & Ink**: Slate-Pine (`#1f2725`), Warm Archival Bone (`#e3e2da`), and Balanced Muted Ink (`#9ca39b`)
  - **10% Disciplined Accent**: Mineral Pale Jade (`#9fc7b8`)
  - **Typography**: `Syne` (display monument) + `DM Sans` (editorial body & tabular numerals)
- **Live Interactive Tool**: AI Citation & GEO Readiness Diagnostic (`components/audit/GeoReadinessCalculator.tsx`) backed by `lib/audit-engine.ts` and Zod-validated `POST /api/audit`.
- **Technical GEO / SEO Infrastructure**:
  - Dynamic `/sitemap.xml` (`app/sitemap.ts`)
  - AI crawler-aware `/robots.txt` (`app/robots.ts`) explicitly addressing `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Googlebot`, `GPTBot`, and `Google-Extended`
  - Dynamic `/llms.txt` directory (`app/llms.txt/route.ts`)
  - Connected server-rendered JSON-LD (`Organization`, `WebSite`, `Service`, `BlogPosting`, `Article`, `Person`, `FAQPage`, `BreadcrumbList`, `DefinedTermSet`)

## Commands

```bash
bun install
bun run dev
bun run build
bun run start
bun run lint
```
