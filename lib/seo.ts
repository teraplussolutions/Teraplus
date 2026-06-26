import { locales, defaultLocale, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";
import type { Metadata } from "next";

export function buildAlternates(path: string): Metadata["alternates"] {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const languages: Record<string, string> = {};
  for (const locale of locales) {
    languages[locale] = `${siteConfig.domain}/${locale}${normalized === "/" ? "" : normalized}`;
  }
  languages["x-default"] = `${siteConfig.domain}/${defaultLocale}${normalized === "/" ? "" : normalized}`;
  return { languages };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Teraplus Solutions",
    url: siteConfig.domain,
    logo: `${siteConfig.domain}/logo.png`,
    email: siteConfig.email.help,
    telephone: siteConfig.phones.map((p) => p.number),
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.facebook,
      siteConfig.social.linkedin,
    ],
  };
}

export function pageMetadata({
  title,
  description,
  path,
  locale,
}: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
}): Metadata {
  return {
    title,
    description,
    metadataBase: new URL(siteConfig.domain),
    alternates: buildAlternates(path),
    openGraph: {
      title,
      description,
      url: `${siteConfig.domain}/${locale}${path}`,
      siteName: "Teraplus Solutions",
      locale,
      type: "website",
    },
  };
}
