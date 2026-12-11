import React from "react";
import { homepageData } from "@/data/homepage";
import {
  getAllBlogPosts,
  getAllCaseStudies,
  getAllResearchStudies,
} from "@/lib/content";
import { buildFaqSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroMonument } from "@/components/home/HeroMonument";
import { IntroThesis } from "@/components/home/IntroThesis";
import { OpeningWindowParallax } from "@/components/motion/ScrollPrimitives";
import { UnequalShowcaseBand } from "@/components/home/UnequalShowcaseBand";
import { GeoReadinessCalculator } from "@/components/audit/GeoReadinessCalculator";
import { MethodologyStaircase } from "@/components/home/MethodologyStaircase";
import { CapabilitiesIndex } from "@/components/home/CapabilitiesIndex";
import { StickyParallaxStory } from "@/components/motion/StickyParallaxStory";
import { EditorialFeedTable } from "@/components/home/EditorialFeedTable";
import { MonumentPricingBand } from "@/components/home/MonumentPricingBand";
import { EditorialFaq } from "@/components/home/EditorialFaq";
import { OneWordCtaBand } from "@/components/home/OneWordCtaBand";

export default function HomePage() {
  const caseStudies = getAllCaseStudies();
  const researchStudies = getAllResearchStudies();
  const blogPosts = getAllBlogPosts();

  const workStoryItems = caseStudies.map((study) => ({
    id: study.slug,
    meta: `${study.industry} · ${study.timeframe}`,
    metric: study.primaryMetric,
    title: study.title,
    summary: study.summary,
    bullets: study.metrics.map((m) => `${m.value} · ${m.label}`),
    image: study.coverImage,
    imageAlt: study.coverAlt,
    href: `/case-studies/${study.slug}`,
    ctaLabel: "Inspect architecture blueprint",
  }));

  return (
    <>
      <JsonLd data={buildFaqSchema(homepageData.faq.items)} />

      {/* Paper Hero + Fog 5-Engine Coverage Band */}
      <HeroMonument />

      {/* Paper: 4 Equal-Height Brex Feature Category Cards */}
      <UnequalShowcaseBand />

      {/* Fog: Overhauled Animated AI Citation Readiness Diagnostic Workbench */}
      <GeoReadinessCalculator compact />

      {/* Paper: Sticky Thesis + 5-Engine Architecture Stack */}
      <IntroThesis />

      {/* Fog: GSAP-Scrubbed Opening Window Architectural Visual */}
      <OpeningWindowParallax
        src={homepageData.parallaxWindow.image}
        alt={homepageData.parallaxWindow.imageAlt}
        heading={homepageData.parallaxWindow.heading}
        caption={homepageData.parallaxWindow.caption}
      />

      {/* Paper: GSAP-Scrubbed 4-Stage Operating Sequence */}
      <MethodologyStaircase />

      {/* Fog: Sticky Parallax Selected Architecture Blueprints */}
      <StickyParallaxStory
        heading={homepageData.workSection.heading}
        intro={homepageData.workSection.remark}
        headerLinkLabel="Inspect all architecture blueprints"
        headerLinkHref="/case-studies"
        items={workStoryItems}
        surface="surface"
        mediaSide="left"
      />

      {/* Paper: Brex Article & Research Horizontal Carousel */}
      <EditorialFeedTable studies={researchStudies} posts={blogPosts} />

      {/* Fog: Interactive 3-Column Practice Capabilities Matrix */}
      <CapabilitiesIndex />

      {/* Paper: Editorial FAQ Accordion */}
      <EditorialFaq
        heading={homepageData.faq.heading}
        items={homepageData.faq.items}
        surface="bg"
      />

      {/* Fog: Transparent Entry Scope & Final CTA */}
      <MonumentPricingBand />
      <OneWordCtaBand />
    </>
  );
}
