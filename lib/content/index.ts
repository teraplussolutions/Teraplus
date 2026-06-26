import type { Locale } from "@/i18n/routing";
import { aboutEn } from "@/lib/data/about.en";
import { industriesEn } from "@/lib/data/industries.en";
import { legalEn } from "@/lib/data/legal.en";
import { projectsEn } from "@/lib/data/projects.en";
import { servicesEn } from "@/lib/data/services.en";
import type {
  AboutContent,
  IndustryContent,
  LegalContent,
  ProjectContent,
  ServiceContent,
} from "@/lib/types/content";

type ContentBundle = {
  services: Record<string, ServiceContent>;
  industries: IndustryContent[];
  projects: ProjectContent[];
  about: AboutContent;
  legal: LegalContent;
};

const bundles: Partial<Record<Locale, ContentBundle>> = {
  en: {
    services: servicesEn,
    industries: industriesEn,
    projects: projectsEn,
    about: aboutEn,
    legal: legalEn,
  },
};

async function loadBundle(locale: Locale): Promise<ContentBundle> {
  if (bundles[locale]) return bundles[locale]!;
  if (locale === "en") return bundles.en!;

  try {
    const mod = await import(`@/lib/data/locales/${locale}`);
    const bundle: ContentBundle = {
      services: mod.services,
      industries: mod.industriesList,
      projects: mod.projectsList,
      about: mod.about,
      legal: mod.legal,
    };
    bundles[locale] = bundle;
    return bundle;
  } catch {
    return bundles.en!;
  }
}

export async function getServices(locale: Locale) {
  return (await loadBundle(locale)).services;
}

export async function getService(locale: Locale, slug: string) {
  return (await getServices(locale))[slug];
}

export async function getIndustries(locale: Locale) {
  return (await loadBundle(locale)).industries;
}

export async function getIndustry(locale: Locale, slug: string) {
  return (await getIndustries(locale)).find((i) => i.slug === slug);
}

export async function getProjects(locale: Locale) {
  return (await loadBundle(locale)).projects;
}

export async function getProject(locale: Locale, slug: string) {
  return (await getProjects(locale)).find((p) => p.slug === slug);
}

export async function getAbout(locale: Locale) {
  return (await loadBundle(locale)).about;
}

export async function getLegal(locale: Locale) {
  return (await loadBundle(locale)).legal;
}

export { industriesEnBySlug } from "@/lib/data/industries.en";
export { projectsEnBySlug } from "@/lib/data/projects.en";
