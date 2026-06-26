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
    title: `${t("privacyTitle")} | Teraplus Solutions`,
    description: t("privacyTitle"),
    path: "/privacy",
    locale: locale as Locale,
  });
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");
  const legal = await getLegal(locale as Locale);

  return (
    <LegalPageTemplate
      title={t("privacyTitle")}
      sections={legal.privacy}
      lastUpdated={t("lastUpdated")}
    />
  );
}
