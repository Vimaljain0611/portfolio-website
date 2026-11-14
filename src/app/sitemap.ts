// src/app/sitemap.ts
// CRITICAL: /showcase and its children must NEVER appear here.
import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL ?? "https://vimaljain.site";

export default function sitemap(): MetadataRoute.Sitemap {
  // Static public routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/experience`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Dynamic project detail routes
  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    lastModified: new Date(`${project.date}-01`),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // /showcase is intentionally excluded
  return [...staticRoutes, ...projectRoutes];
}
