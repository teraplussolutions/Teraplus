import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageBanner } from "@/components/layout/PageBanner";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site";
import { Mail, Phone } from "lucide-react";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const tc = await getTranslations("common");

  return (
    <>
      <PageBanner title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <RevealOnScroll>
            <div className="rounded border border-intel-border p-8 bg-intel-bg-alt">
              <h2 className="font-semibold text-lg flex items-center gap-2">
                <Mail className="text-intel-primary" size={22} aria-hidden />
                {t("general")}
              </h2>
              <Button href={`mailto:${siteConfig.email.help}`} variant="link" className="mt-4 text-base">
                {siteConfig.email.help}
              </Button>
              <div className="mt-8">
                <Button href={`mailto:${siteConfig.email.help}`}>{tc("emailUs")}</Button>
              </div>
            </div>
          </RevealOnScroll>
          <RevealOnScroll>
            <div className="rounded border border-intel-border p-8 bg-white">
              <h2 className="font-semibold text-lg flex items-center gap-2">
                <Phone className="text-intel-primary" size={22} aria-hidden />
                {tc("callUs")}
              </h2>
              <ul className="mt-4 space-y-3">
                {siteConfig.phones.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="text-intel-primary font-medium hover:underline">
                      {p.number}
                    </a>
                    {p.label && <span className="block text-sm text-intel-muted">{p.label}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>
        </div>
        <RevealOnScroll className="mt-12 text-center text-sm text-intel-muted">
          <p>{t("legal")}: <a href={`mailto:${siteConfig.email.legal}`} className="text-intel-primary hover:underline">{siteConfig.email.legal}</a></p>
          <p className="mt-4">
            <Link href="/terms" className="text-intel-primary hover:underline">{tc("termsTitle")}</Link>
            {" · "}
            <Link href="/privacy" className="text-intel-primary hover:underline">{tc("privacyTitle")}</Link>
          </p>
        </RevealOnScroll>
      </div>
    </>
  );
}
