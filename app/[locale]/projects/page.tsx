import { setRequestLocale } from "next-intl/server";
import { ProjectsClient } from "@/components/projects/ProjectsClient";
import { getIndustries, getProjects, getServices } from "@/lib/content";
import type { Locale } from "@/i18n/routing";

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const projects = await getProjects(locale as Locale);
  const industries = await getIndustries(locale as Locale);
  const services = await getServices(locale as Locale);

  return <ProjectsClient projects={projects} industries={industries} services={services} />;
}
