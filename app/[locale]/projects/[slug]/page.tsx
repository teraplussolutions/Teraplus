import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageBanner } from "@/components/layout/PageBanner";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { getProject } from "@/lib/content";
import { projectsEn } from "@/lib/data/projects.en";
import { routing, type Locale } from "@/i18n/routing";
import type { Metadata } from "next";

export function generateStaticParams() {
  return projectsEn.flatMap((p) =>
    routing.locales.map((locale) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getProject(locale as Locale, slug);
  if (!project) return {};
  return { title: `${project.title} | Teraplus Solutions`, description: project.excerpt };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const project = await getProject(locale as Locale, slug);
  if (!project) notFound();

  return (
    <>
      <PageBanner title={project.title} subtitle={project.excerpt} image={project.image} />
      <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8 space-y-12">
        <RevealOnScroll>
          <div>
            <h2 className="text-lg font-bold text-intel-primary">{t("challenge")}</h2>
            <p className="mt-3 text-intel-muted leading-relaxed">{project.challenge}</p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll>
          <div>
            <h2 className="text-lg font-bold text-intel-primary">{t("approach")}</h2>
            <p className="mt-3 text-intel-muted leading-relaxed">{project.approach}</p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll>
          <div>
            <h2 className="text-lg font-bold text-intel-primary">{t("outcome")}</h2>
            <p className="mt-3 text-intel-muted leading-relaxed">{project.outcome}</p>
          </div>
        </RevealOnScroll>
        <RevealOnScroll>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="rounded border border-intel-border px-3 py-1 text-sm">{tech}</span>
            ))}
          </div>
        </RevealOnScroll>
        <div className="text-center pt-4">
          <Button href="/contact">{t("getInTouch")}</Button>
        </div>
      </div>
    </>
  );
}
