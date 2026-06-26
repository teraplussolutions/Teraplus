import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageBanner } from "@/components/layout/PageBanner";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "common" });
  return pageMetadata({
    title: `${t("careersTitle")} | Teraplus Solutions`,
    description: t("careersText"),
    path: "/careers",
    locale: locale as Locale,
  });
}

export default async function CareersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");

  return (
    <>
      <PageBanner title={t("careersTitle")} subtitle={t("careersText")} />
      <div className="mx-auto max-w-2xl px-6 py-16 lg:px-8 text-center">
        <RevealOnScroll>
          <p className="text-intel-muted leading-relaxed">{t("careersText")}</p>
          <p className="mt-6 text-intel-muted leading-relaxed">
            Send your CV and a brief introduction to{" "}
            <a href={`mailto:${siteConfig.email.help}`} className="text-intel-primary font-medium hover:underline">
              {siteConfig.email.help}
            </a>
            .
          </p>
          <div className="mt-10">
            <Button href={`mailto:${siteConfig.email.help}?subject=Career%20Inquiry`}>{t("careersCta")}</Button>
          </div>
        </RevealOnScroll>
      </div>
    </>
  );
}
