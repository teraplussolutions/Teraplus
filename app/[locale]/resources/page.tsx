import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageBanner } from "@/components/layout/PageBanner";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { resourcesFaqsEn } from "@/lib/data/resources.en";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "resources" });
  return pageMetadata({
    title: `${t("title")} | Teraplus Solutions`,
    description: t("subtitle"),
    path: "/resources",
    locale: locale as Locale,
  });
}

export default async function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("resources");
  const tc = await getTranslations("common");

  return (
    <>
      <PageBanner title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
        <h2 className="text-2xl font-bold text-intel-text">{tc("faq")}</h2>
        <div className="mt-8 space-y-4">
          {resourcesFaqsEn.map((faq) => (
            <RevealOnScroll key={faq.question}>
              <details className="group rounded border border-intel-border bg-white open:shadow-sm">
                <summary className="cursor-pointer list-none px-6 py-4 font-semibold text-intel-text flex justify-between items-center gap-4 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="text-intel-primary text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="px-6 pb-4 text-intel-muted leading-relaxed">{faq.answer}</p>
              </details>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </>
  );
}
