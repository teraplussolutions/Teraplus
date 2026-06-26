import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { serviceSlugList } from "@/lib/data/service-slugs";
import { projectsEn } from "@/lib/data/projects.en";
import { siteConfig } from "@/lib/site";

const staticPaths = [
  "",
  "/services",
  "/projects",
  "/industries",
  "/about",
  "/contact",
  "/resources",
  "/careers",
  "/terms",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteConfig.domain}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.8,
      });
    }
    for (const slug of serviceSlugList) {
      entries.push({
        url: `${siteConfig.domain}/${locale}/services/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
    for (const project of projectsEn) {
      entries.push({
        url: `${siteConfig.domain}/${locale}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}
