import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageBanner } from "@/components/layout/PageBanner";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { getAbout } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return pageMetadata({
    title: `${t("title")} | Teraplus Solutions`,
    description: t("subtitle"),
    path: "/about",
    locale: locale as Locale,
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const ta = await getTranslations("about");
  const about = await getAbout(locale as Locale);

  return (
    <>
      <PageBanner title={ta("title")} subtitle={ta("subtitle")} />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 space-y-20">
        <RevealOnScroll>
          <section id="overview">
            <h2 className="text-2xl font-bold">{t("overview")}</h2>
            <p className="mt-4 max-w-3xl text-intel-muted leading-relaxed">{about.overview}</p>
          </section>
        </RevealOnScroll>

        <div className="grid md:grid-cols-2 gap-12">
          <RevealOnScroll>
            <section id="mission">
              <h2 className="text-xl font-bold text-intel-primary">{t("mission")}</h2>
              <p className="mt-4 text-intel-muted leading-relaxed">{about.mission}</p>
            </section>
          </RevealOnScroll>
          <RevealOnScroll>
            <section id="vision">
              <h2 className="text-xl font-bold text-intel-primary">{t("vision")}</h2>
              <p className="mt-4 text-intel-muted leading-relaxed">{about.vision}</p>
            </section>
          </RevealOnScroll>
        </div>

        <RevealOnScroll>
          <section id="values">
            <h2 className="text-2xl font-bold">{t("values")}</h2>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {about.values.map((v) => (
                <div key={v.title} className="rounded border border-intel-border p-6 bg-intel-bg-alt">
                  <h3 className="font-semibold">{v.title}</h3>
                  <p className="mt-2 text-sm text-intel-muted">{v.description}</p>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        <RevealOnScroll>
          <section id="timeline">
            <h2 className="text-2xl font-bold">{t("timeline")}</h2>
            <div className="mt-8 space-y-6 max-w-2xl border-l-2 border-intel-primary pl-6">
              {about.timeline.map((entry) => (
                <div key={entry.year}>
                  <span className="text-sm font-bold text-intel-primary">{entry.year}</span>
                  <h3 className="font-semibold mt-1">{entry.title}</h3>
                  <p className="text-sm text-intel-muted mt-1">{entry.description}</p>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        <RevealOnScroll>
          <section id="team" className="bg-intel-bg-alt rounded-lg p-8 md:p-12">
            <h2 className="text-2xl font-bold">{t("teamExpertise")}</h2>
            <p className="mt-4 max-w-3xl text-intel-muted">{ta("teamIntro")}</p>
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
              {about.teamStats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-intel-primary">{stat.value}</div>
                  <div className="mt-1 text-sm text-intel-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>

        <RevealOnScroll>
          <section id="approach">
            <h2 className="text-2xl font-bold">{t("ourApproach")}</h2>
            <ol className="mt-8 grid md:grid-cols-2 gap-6">
              {about.approach.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-intel-primary text-white text-sm font-bold">{i + 1}</span>
                  <div>
                    <h3 className="font-semibold">{step.title}</h3>
                    <p className="text-sm text-intel-muted mt-1">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </RevealOnScroll>

        <RevealOnScroll>
          <section id="global">
            <h2 className="text-2xl font-bold">{t("globalReach")}</h2>
            <p className="mt-4 max-w-3xl text-intel-muted leading-relaxed">{about.globalReach}</p>
          </section>
        </RevealOnScroll>

        <div className="text-center">
          <Button href="/contact">{t("getInTouch")}</Button>
        </div>
      </div>
    </>
  );
}
