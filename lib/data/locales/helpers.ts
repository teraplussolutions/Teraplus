import type {
  AboutContent,
  IndustryContent,
  LegalContent,
  ProjectContent,
  ServiceContent,
  ServiceProcessStep,
} from "@/lib/types/content";

export function mergeServices(
  base: Record<string, ServiceContent>,
  overrides: Record<string, Partial<ServiceContent>>,
  process?: ServiceProcessStep[],
): Record<string, ServiceContent> {
  return Object.fromEntries(
    Object.entries(base).map(([slug, en]) => {
      const o = overrides[slug];
      if (!o && !process) return [slug, en];
      return [
        slug,
        {
          ...en,
          ...o,
          description: o?.description ?? en.description,
          benefits: o?.benefits ?? en.benefits,
          process: process ?? o?.process ?? en.process,
        },
      ];
    }),
  );
}

export function mergeIndustries(
  base: IndustryContent[],
  overrides: Record<string, Partial<IndustryContent>>,
): IndustryContent[] {
  return base.map((item) => ({
    ...item,
    ...overrides[item.slug],
    challenges: overrides[item.slug]?.challenges ?? item.challenges,
  }));
}

export function mergeProjects(
  base: ProjectContent[],
  overrides: Record<string, Partial<ProjectContent>>,
): ProjectContent[] {
  return base.map((item) => ({
    ...item,
    ...overrides[item.slug],
  }));
}

export function mergeAbout(
  base: AboutContent,
  override: Partial<AboutContent>,
): AboutContent {
  return {
    ...base,
    ...override,
    values: override.values ?? base.values,
    timeline: override.timeline ?? base.timeline,
    teamStats: override.teamStats ?? base.teamStats,
    approach: override.approach ?? base.approach,
  };
}

export function mergeLegal(
  base: LegalContent,
  override: Partial<LegalContent>,
): LegalContent {
  return {
    terms: override.terms ?? base.terms,
    privacy: override.privacy ?? base.privacy,
  };
}
