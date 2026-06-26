import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { IntelHeroCarousel } from "@/components/home/IntelHeroCarousel";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { getProjects, getServices } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import Image from "next/image";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL(siteConfig.domain),
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tc = await getTranslations("common");
  const services = await getServices(locale as Locale);
  const projects = await getProjects(locale as Locale);

  const slides = [
    {
      image: "/images/hero/slide-1.jpg",
      headline: t("hero1Title"),
      subcopy: t("hero1Sub"),
      ctaLabel: t("hero1Cta"),
      ctaHref: "/services",
      secondaryLabel: tc("getInTouch"),
      secondaryHref: "/contact",
    },
    {
      image: "/images/hero/slide-2.jpg",
      headline: t("hero2Title"),
      subcopy: t("hero2Sub"),
      ctaLabel: t("hero2Cta"),
      ctaHref: "/services/mobile-app-development",
    },
    {
      image: "/images/hero/slide-3.jpg",
      headline: t("hero3Title"),
      subcopy: t("hero3Sub"),
      ctaLabel: t("hero3Cta"),
      ctaHref: "/services/website-development",
    },
    {
      image: "/images/hero/slide-4.jpg",
      headline: t("hero4Title"),
      subcopy: t("hero4Sub"),
      ctaLabel: t("hero4Cta"),
      ctaHref: "/services/technical-support",
    },
    {
      image: "/images/hero/slide-5.png",
      headline: t("hero5Title"),
      subcopy: t("hero5Sub"),
      ctaLabel: t("hero5Cta"),
      ctaHref: "/contact",
    },
  ];

  return (
    <>
      <IntelHeroCarousel slides={slides} />

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealOnScroll>
            <h2 className="text-2xl md:text-3xl font-bold text-intel-text">{t("focusTitle")}</h2>
            <p className="mt-2 text-intel-muted">{t("focusSubtitle")}</p>
          </RevealOnScroll>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.focusServices.map((slug, i) => {
              const svc = services[slug];
              if (!svc) return null;
              return (
                <RevealOnScroll key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className="group block overflow-hidden rounded border border-intel-border bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative h-44 bg-intel-bg-alt">
                      <Image src={svc.image} alt="" fill className="object-cover transition-transform group-hover:scale-105" sizes="400px" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-semibold text-intel-text group-hover:text-intel-primary">{svc.title}</h3>
                      <p className="mt-2 text-sm text-intel-muted line-clamp-2">{svc.tagline}</p>
                      <span className="mt-3 inline-block text-sm font-medium text-intel-primary">{tc("learnMore")} →</span>
                    </div>
                  </Link>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-intel-bg-alt py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealOnScroll className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">{t("projectsTitle")}</h2>
              <p className="mt-2 text-intel-muted">{t("projectsSubtitle")}</p>
            </div>
            <Button href="/projects" variant="link">{t("viewProjects")}</Button>
          </RevealOnScroll>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {projects.slice(0, 3).map((p) => (
              <RevealOnScroll key={p.slug}>
                <Link href={`/projects/${p.slug}`} className="group block overflow-hidden rounded border border-intel-border bg-white hover:-translate-y-1 hover:shadow-lg transition-all">
                  <div className="relative h-40">
                    <Image src={p.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform" sizes="400px" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold group-hover:text-intel-primary">{p.title}</h3>
                    <p className="mt-2 text-sm text-intel-muted line-clamp-2">{p.excerpt}</p>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-intel-midnight py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <RevealOnScroll>
            <h2 className="text-2xl md:text-3xl font-bold">{t("ctaTitle")}</h2>
            <p className="mt-4 text-white/80 max-w-xl mx-auto">{t("ctaSub")}</p>
            <div className="mt-8">
              <Button href="/contact">{t("ctaButton")}</Button>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
