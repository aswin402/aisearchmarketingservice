import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { comparisons } from "@/data/comparisons";
import {
  getAllBlogPosts,
  getAllCaseStudies,
  getAllResearchStudies,
} from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/blog",
    "/research",
    "/case-studies",
    "/pricing",
    "/audit",
    "/glossary",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : path === "/services" || path === "/audit" ? 0.9 : 0.8,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const industryRoutes: MetadataRoute.Sitemap = industries.map((industry) => ({
    url: `${baseUrl}/industries/${industry.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = comparisons.map((guide) => ({
    url: `${baseUrl}/compare/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = getAllBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const researchRoutes: MetadataRoute.Sitemap = getAllResearchStudies().map(
    (study) => ({
      url: `${baseUrl}/research/${study.slug}`,
      lastModified: new Date(study.updatedAt),
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  const caseStudyRoutes: MetadataRoute.Sitemap = getAllCaseStudies().map(
    (study) => ({
      url: `${baseUrl}/case-studies/${study.slug}`,
      lastModified: new Date(study.publishedAt),
      changeFrequency: "monthly",
      priority: 0.8,
    })
  );

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...comparisonRoutes,
    ...researchRoutes,
    ...blogRoutes,
    ...caseStudyRoutes,
  ];
}
