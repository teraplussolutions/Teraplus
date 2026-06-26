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
import { aboutOverrideMk } from "./mk/about-overrides";
import { industriesOverridesMk } from "./mk/industries-overrides";
import { legalOverrideMk } from "./mk/legal-overrides";
import { projectsOverridesMk } from "./mk/projects-overrides";
import { servicesOverridesMk } from "./mk/services-overrides";
import { servicesOverridesMkB } from "./mk/services-overrides-b";

const servicesOverrides = {
  ...servicesOverridesMk,
  ...servicesOverridesMkB,
};

export const services = mergeServices(servicesEn, servicesOverrides);
export const industriesList = mergeIndustries(industriesEn, industriesOverridesMk);
export const projectsList = mergeProjects(projectsEn, projectsOverridesMk);
export const about = mergeAbout(aboutEn, aboutOverrideMk);
export const legal = mergeLegal(legalEn, legalOverrideMk);
