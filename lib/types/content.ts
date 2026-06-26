export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  description: string;
}

export interface ServiceContent {
  title: string;
  tagline: string;
  description: string[];
  benefits: ServiceBenefit[];
  process: ServiceProcessStep[];
  technologies: string[];
  image: string;
}

export interface ServiceSlugEntry {
  slug: string;
  category: string;
}

export interface IndustryContent {
  slug: string;
  title: string;
  description: string;
  challenges: string[];
  relatedServiceSlugs: string[];
}

export interface ProjectContent {
  slug: string;
  title: string;
  excerpt: string;
  industrySlug: string;
  serviceSlugs: string[];
  challenge: string;
  approach: string;
  outcome: string;
  technologies: string[];
  image: string;
}

export interface AboutValue {
  title: string;
  description: string;
}

export interface AboutTimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface AboutTeamStat {
  label: string;
  value: string;
}

export interface AboutApproachStep {
  title: string;
  description: string;
}

export interface AboutContent {
  overview: string;
  mission: string;
  vision: string;
  values: AboutValue[];
  timeline: AboutTimelineEntry[];
  teamStats: AboutTeamStat[];
  approach: AboutApproachStep[];
  globalReach: string;
}

export interface LegalSection {
  title: string;
  content: string;
}

export interface LegalContent {
  terms: LegalSection[];
  privacy: LegalSection[];
}
