import type { ServiceSlugEntry } from "@/lib/types/content";

export const serviceSlugs: ServiceSlugEntry[] = [
  { slug: "custom-software-development", category: "Software Development" },
  { slug: "mobile-app-development", category: "Mobile Development" },
  { slug: "android-development", category: "Mobile Development" },
  { slug: "ios-development", category: "Mobile Development" },
  { slug: "cross-platform-development", category: "Mobile Development" },
  { slug: "website-development", category: "Web Development" },
  { slug: "web-applications", category: "Web Development" },
  { slug: "saas-development", category: "Web Development" },
  { slug: "cloud-solutions", category: "Cloud & Infrastructure" },
  { slug: "digital-transformation", category: "Consulting & Strategy" },
  { slug: "it-consultancy", category: "Consulting & Strategy" },
  { slug: "technology-advisory", category: "Consulting & Strategy" },
  { slug: "business-automation", category: "Consulting & Strategy" },
  { slug: "erp-solutions", category: "Enterprise Systems" },
  { slug: "crm-solutions", category: "Enterprise Systems" },
  { slug: "ai-integration", category: "Emerging Technology" },
  { slug: "api-development", category: "Integration & Data" },
  { slug: "database-design", category: "Integration & Data" },
  { slug: "ui-ux-design", category: "Design" },
  { slug: "devops", category: "Cloud & Infrastructure" },
  { slug: "managed-it-services", category: "IT Operations" },
  { slug: "technical-support", category: "IT Operations" },
  { slug: "network-infrastructure", category: "Infrastructure" },
  { slug: "server-infrastructure", category: "Infrastructure" },
  { slug: "cybersecurity", category: "Security" },
  { slug: "system-integration", category: "Integration & Data" },
  { slug: "maintenance-support", category: "IT Operations" },
];

export const serviceSlugList = serviceSlugs.map((entry) => entry.slug);

export const serviceCategories = [
  ...new Set(serviceSlugs.map((entry) => entry.category)),
];
