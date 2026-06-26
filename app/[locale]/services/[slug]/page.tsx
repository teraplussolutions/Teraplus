import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { ServicePageTemplate } from "@/components/services/ServicePageTemplate";
import { getProjects, getService } from "@/lib/content";
import { serviceSlugList } from "@/lib/data/service-slugs";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";

export function generateStaticParams() {
  return serviceSlugList.flatMap((slug) =>
    ["en", "mk", "fr", "es", "de", "el", "sq", "sr"].map((locale) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = await getService(locale as Locale, slug);
  if (!service) return {};
  return { title: `${service.title} | Teraplus Solutions`, description: service.tagline };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const service = await getService(locale as Locale, slug);
  if (!service) notFound();
  const projects = await getProjects(locale as Locale);
  const related = projects.filter((p) => p.serviceSlugs.includes(slug));

  return (
    <ServicePageTemplate
      service={service}
      projects={related.length ? related : projects}
      labels={{
        benefits: t("benefits"),
        process: t("process"),
        technologies: t("technologies"),
        portfolio: t("portfolio"),
        getInTouch: t("getInTouch"),
        viewAll: t("viewAll"),
      }}
    />
  );
}
