import type { MetadataRoute } from "next";
import { companyConfig } from "@/config/company";
import { servicesData } from "@/data/services";
import { solutionsData } from "@/data/solutions";
import { industriesData } from "@/data/industries";
import { insightsData } from "@/data/insights";
import { projectsData } from "@/data/projects";
import { getApprovedJobs } from "@/data/jobs";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = companyConfig.officialWebsite;
  const now = new Date();

  const staticRoutes = [
    "",
    "/services",
    "/solutions",
    "/industries",
    "/technologies",
    "/about",
    "/our-approach",
    "/our-process",
    "/portfolio",
    "/careers",
    "/careers/submit-resume",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookie-policy",
    "/cookie-preferences",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = servicesData.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const solutionRoutes = solutionsData.map((s) => ({
    url: `${base}/solutions/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const industryRoutes = industriesData.map((i) => ({
    url: `${base}/industries/${i.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const insightRoutes = insightsData.map((a) => ({
    url: `${base}/insights/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const projectRoutes = projectsData.map((p) => ({
    url: `${base}/portfolio/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const jobRoutes = getApprovedJobs().map((j) => ({
    url: `${base}/careers/${j.slug}`,
    lastModified: new Date(j.datePosted),
    changeFrequency: "daily" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...solutionRoutes,
    ...industryRoutes,
    ...insightRoutes,
    ...projectRoutes,
    ...jobRoutes,
  ];
}
