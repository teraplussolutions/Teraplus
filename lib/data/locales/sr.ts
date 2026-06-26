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

import { aboutOverride } from "./sr/about";
import { industryOverrides } from "./sr/industries";
import { legalOverride } from "./sr/legal";
import { projectOverrides } from "./sr/projects";
import { serviceOverrides } from "./sr/services";

export const services = mergeServices(servicesEn, serviceOverrides);
export const industriesList = mergeIndustries(industriesEn, industryOverrides);
export const projectsList = mergeProjects(projectsEn, projectOverrides);
export const about = mergeAbout(aboutEn, aboutOverride);
export const legal = mergeLegal(legalEn, legalOverride);
