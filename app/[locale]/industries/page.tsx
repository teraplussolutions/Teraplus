import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageBanner } from "@/components/layout/PageBanner";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { getIndustries, getProjects, getServices } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "common" });
  return pageMetadata({
    title: `${t("allIndustries")} | Teraplus Solutions`,
    description: t("allIndustries"),
    path: "/industries",
    locale: locale as Locale,
  });
}

export default async function IndustriesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const ti = await getTranslations("industriesPage");
  const industries = await getIndustries(locale as Locale);
  const services = await getServices(locale as Locale);
  const projects = await getProjects(locale as Locale);

  return (
    <>
      <PageBanner title={t("allIndustries")} subtitle={ti("subtitle")} />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 space-y-20">
        {industries.map((ind) => {
          const relatedProjects = projects.filter((p) => p.industrySlug === ind.slug).slice(0, 2);
          return (
            <RevealOnScroll key={ind.slug}>
              <section id={ind.slug} className="scroll-mt-24 border-b border-intel-border pb-16 last:border-0">
                <h2 className="text-2xl font-bold text-intel-text">{ind.title}</h2>
                <p className="mt-4 max-w-3xl text-intel-muted leading-relaxed">{ind.description}</p>
                <h3 className="mt-8 font-semibold text-intel-text">{t("challenges")}</h3>
                <ul className="mt-3 list-disc pl-5 space-y-2 text-intel-muted max-w-3xl">
                  {ind.challenges.map((c) => (
                    <li key={c.slice(0, 30)}>{c}</li>
                  ))}
                </ul>
                <h3 className="mt-8 font-semibold">{t("relatedServices")}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {ind.relatedServiceSlugs.map((slug) => (
                    <Link
                      key={slug}
                      href={`/services/${slug}`}
                      className="rounded border border-intel-border px-3 py-1.5 text-sm hover:bg-intel-primary hover:text-white hover:border-intel-primary transition-colors"
                    >
                      {services[slug]?.title ?? slug}
                    </Link>
                  ))}
                </div>
                {relatedProjects.length > 0 && (
                  <div className="mt-8 grid md:grid-cols-2 gap-4">
                    {relatedProjects.map((p) => (
                      <Link key={p.slug} href={`/projects/${p.slug}`} className="group flex gap-4 rounded border border-intel-border p-4 hover:shadow-md transition-all">
                        <div className="relative h-20 w-28 shrink-0 rounded overflow-hidden">
                          <Image src={p.image} alt="" fill className="object-cover" sizes="120px" />
                        </div>
                        <div>
                          <h4 className="font-medium group-hover:text-intel-primary">{p.title}</h4>
                          <p className="text-sm text-intel-muted line-clamp-2 mt-1">{p.excerpt}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </section>
            </RevealOnScroll>
          );
        })}
      </div>
    </>
  );
}
