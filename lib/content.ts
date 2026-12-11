import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ContentFaqItem {
  question: string;
  answer: string;
}

export interface BlogPostFrontmatter {
  title: string;
  description: string;
  tldr: string;
  publishedAt: string;
  updatedAt: string;
  authorSlug: string;
  category: "GEO Strategy" | "Technical AI SEO" | "Answer Engine Optimization" | "Measurement" | "Authority & PR";
  tags: string[];
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  faq?: ContentFaqItem[];
}

export interface BlogPost extends BlogPostFrontmatter {
  slug: string;
  readingTimeMinutes: number;
  wordCount: number;
  html: string;
  headings: TocHeading[];
}

export interface ResearchStudyFrontmatter {
  title: string;
  description: string;
  tldr: string;
  publishedAt: string;
  updatedAt: string;
  authorSlug: string;
  sampleSize: string;
  enginesCovered: string[];
  keyFinding: string;
  coverImage: string;
  coverAlt: string;
  metrics: { label: string; value: string; context: string }[];
  faq?: ContentFaqItem[];
}

export interface ResearchStudy extends ResearchStudyFrontmatter {
  slug: string;
  readingTimeMinutes: number;
  html: string;
  headings: TocHeading[];
}

export interface CaseStudyFrontmatter {
  title: string;
  clientProfile: string;
  industry: string;
  industrySlug: string;
  serviceSlug: string;
  publishedAt: string;
  summary: string;
  scopeType: "Representative Engagement Blueprint";
  timeframe: string;
  primaryMetric: string;
  primaryMetricLabel: string;
  metrics: { label: string; value: string; note: string }[];
  coverImage: string;
  coverAlt: string;
  aspectPreference?: "landscape" | "portrait" | "wide";
}

export interface CaseStudy extends CaseStudyFrontmatter {
  slug: string;
  html: string;
  headings: TocHeading[];
}

const CONTENT_ROOT = path.join(process.cwd(), "content");

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function renderMarkdownWithToc(markdown: string): {
  html: string;
  headings: TocHeading[];
  wordCount: number;
  readingTimeMinutes: number;
} {
  const headings: TocHeading[] = [];
  const renderer = new marked.Renderer();

  renderer.heading = ({ text, depth }) => {
    const cleanText = text.replace(/<[^>]+>/g, "");
    const id = slugifyHeading(cleanText);
    if (depth === 2 || depth === 3) {
      headings.push({ id, text: cleanText, level: depth });
    }
    return `<h${depth} id="${id}">${text}</h${depth}>\n`;
  };

  const html = marked.parse(markdown, {
    renderer,
    gfm: true,
    breaks: false,
  }) as string;

  const words = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_`>\-\[\]()|]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const readingTimeMinutes = Math.max(3, Math.ceil(words / 225));

  return { html, headings, wordCount: words, readingTimeMinutes };
}

function readMarkdownFiles(dirName: string): { slug: string; raw: string }[] {
  const fullDir = path.join(CONTENT_ROOT, dirName);
  if (!fs.existsSync(fullDir)) return [];
  return fs
    .readdirSync(fullDir)
    .filter((file) => file.endsWith(".md") || file.endsWith(".mdx"))
    .map((file) => ({
      slug: file.replace(/\.mdx?$/, ""),
      raw: fs.readFileSync(path.join(fullDir, file), "utf8"),
    }));
}

export function getAllBlogPosts(): BlogPost[] {
  return readMarkdownFiles("blog")
    .map(({ slug, raw }) => {
      const { data, content } = matter(raw);
      const rendered = renderMarkdownWithToc(content);
      return {
        slug,
        ...(data as BlogPostFrontmatter),
        readingTimeMinutes: rendered.readingTimeMinutes,
        wordCount: rendered.wordCount,
        html: rendered.html,
        headings: rendered.headings,
      };
    })
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getAllBlogPosts().find((post) => post.slug === slug);
}

export function getAllResearchStudies(): ResearchStudy[] {
  return readMarkdownFiles("research")
    .map(({ slug, raw }) => {
      const { data, content } = matter(raw);
      const rendered = renderMarkdownWithToc(content);
      return {
        slug,
        ...(data as ResearchStudyFrontmatter),
        readingTimeMinutes: rendered.readingTimeMinutes,
        html: rendered.html,
        headings: rendered.headings,
      };
    })
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getResearchStudyBySlug(slug: string): ResearchStudy | undefined {
  return getAllResearchStudies().find((study) => study.slug === slug);
}

export function getAllCaseStudies(): CaseStudy[] {
  return readMarkdownFiles("case-studies")
    .map(({ slug, raw }) => {
      const { data, content } = matter(raw);
      const rendered = renderMarkdownWithToc(content);
      return {
        slug,
        ...(data as CaseStudyFrontmatter),
        html: rendered.html,
        headings: rendered.headings,
      };
    })
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return getAllCaseStudies().find((cs) => cs.slug === slug);
}
