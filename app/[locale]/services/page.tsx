import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageBanner } from "@/components/layout/PageBanner";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { getServices } from "@/lib/content";
import { serviceSlugs } from "@/lib/data/service-slugs";
import type { Locale } from "@/i18n/routing";
import Image from "next/image";

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const ts = await getTranslations("servicesPage");
  const services = await getServices(locale as Locale);

  const grouped = serviceSlugs.reduce<Record<string, typeof serviceSlugs>>((acc, entry) => {
    (acc[entry.category] ??= []).push(entry);
    return acc;
  }, {});

  return (
    <>
      <PageBanner title={t("allServices")} subtitle={ts("subtitle")} />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {Object.entries(grouped).map(([category, entries]) => (
          <section key={category} className="mb-16 last:mb-0">
            <RevealOnScroll>
              <h2 className="text-xl font-bold text-intel-text border-b border-intel-border pb-3">{category}</h2>
            </RevealOnScroll>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {entries.map(({ slug }) => {
                const svc = services[slug];
                if (!svc) return null;
                return (
                  <RevealOnScroll key={slug}>
                    <Link
                      href={`/services/${slug}`}
                      className="group flex flex-col overflow-hidden rounded border border-intel-border bg-white hover:-translate-y-1 hover:shadow-lg transition-all h-full"
                    >
                      <div className="relative h-40 bg-intel-bg-alt">
                        <Image src={svc.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform" sizes="400px" />
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <h3 className="font-semibold text-intel-text group-hover:text-intel-primary">{svc.title}</h3>
                        <p className="mt-2 text-sm text-intel-muted flex-1">{svc.tagline}</p>
                        <span className="mt-3 text-sm font-medium text-intel-primary">{t("learnMore")} →</span>
                      </div>
                    </Link>
                  </RevealOnScroll>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
