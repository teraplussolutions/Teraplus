import { setRequestLocale, getTranslations } from "next-intl/server";
import { LegalPageTemplate } from "@/components/legal/LegalPageTemplate";
import { getLegal } from "@/lib/content";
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
    title: `${t("termsTitle")} | Teraplus Solutions`,
    description: t("termsTitle"),
    path: "/terms",
    locale: locale as Locale,
  });
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const legal = await getLegal(locale as Locale);

  return (
    <LegalPageTemplate
      title={t("termsTitle")}
      sections={legal.terms}
      lastUpdated={t("lastUpdated")}
    />
  );
}
