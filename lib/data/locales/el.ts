import { aboutEn } from "@/lib/data/about.en";
import { industriesEn } from "@/lib/data/industries.en";
import { legalEn } from "@/lib/data/legal.en";
import { projectsEn } from "@/lib/data/projects.en";
import { servicesEn } from "@/lib/data/services.en";
import {
  mergeAbout,
  mergeIndustries,
  mergeLegal,
  mergeProjects,
  mergeServices,
} from "@/lib/data/locales/helpers";

import { aboutOverride } from "./el/about";
import { industryOverrides } from "./el/industries";
import { legalOverride } from "./el/legal";
import { projectOverrides } from "./el/projects";
import { serviceOverrides } from "./el/services";

export const services = mergeServices(servicesEn, serviceOverrides);
export const industriesList = mergeIndustries(industriesEn, industryOverrides);
export const projectsList = mergeProjects(projectsEn, projectOverrides);
export const about = mergeAbout(aboutEn, aboutOverride);
export const legal = mergeLegal(legalEn, legalOverride);
