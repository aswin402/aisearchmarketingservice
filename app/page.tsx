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

      <HeroMonument />
      <IntroThesis />
      <OpeningWindowParallax
        src={homepageData.parallaxWindow.image}
        alt={homepageData.parallaxWindow.imageAlt}
        heading={homepageData.parallaxWindow.heading}
        caption={homepageData.parallaxWindow.caption}
      />
      <UnequalShowcaseBand />
      <GeoReadinessCalculator compact />
      <MethodologyStaircase />
      <CapabilitiesIndex />
      <StickyParallaxStory
        heading={homepageData.workSection.heading}
        intro={homepageData.workSection.remark}
        headerLinkLabel="Inspect all architecture blueprints"
        headerLinkHref="/case-studies"
        items={workStoryItems}
        surface="bg"
        mediaSide="left"
      />
      <EditorialFeedTable studies={researchStudies} posts={blogPosts} />
      <MonumentPricingBand />
      <EditorialFaq
        heading={homepageData.faq.heading}
        items={homepageData.faq.items}
      />
      <OneWordCtaBand />
    </>
  );
}
