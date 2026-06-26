"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-intel-midnight text-white">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">{t("company")}</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li><Link href="/about" className="hover:text-intel-primary transition-colors">{t("about")}</Link></li>
              <li><Link href="/careers" className="hover:text-intel-primary transition-colors">{t("careers")}</Link></li>
              <li><Link href="/projects" className="hover:text-intel-primary transition-colors">{t("projects")}</Link></li>
              <li><Link href="/contact" className="hover:text-intel-primary transition-colors">{t("contact")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">{t("solutions")}</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li><Link href="/services/custom-software-development" className="hover:text-intel-primary">{t("customSoftware")}</Link></li>
              <li><Link href="/services/saas-development" className="hover:text-intel-primary">{t("saas")}</Link></li>
              <li><Link href="/services/cloud-solutions" className="hover:text-intel-primary">{t("cloud")}</Link></li>
              <li><Link href="/services/digital-transformation" className="hover:text-intel-primary">{t("digitalTransform")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">{t("services")}</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li><Link href="/services/mobile-app-development" className="hover:text-intel-primary">{t("mobile")}</Link></li>
              <li><Link href="/services/website-development" className="hover:text-intel-primary">{t("web")}</Link></li>
              <li><Link href="/services/cybersecurity" className="hover:text-intel-primary">{t("security")}</Link></li>
              <li><Link href="/services" className="hover:text-intel-primary font-medium">{t("viewAll")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">{t("industries")}</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li><Link href="/industries#healthcare" className="hover:text-intel-primary">{t("healthcare")}</Link></li>
              <li><Link href="/industries#financial-services" className="hover:text-intel-primary">{t("finance")}</Link></li>
              <li><Link href="/industries" className="hover:text-intel-primary font-medium">{t("viewAllIndustries")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">{t("resources")}</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li><Link href="/resources" className="hover:text-intel-primary">{t("resourcesPage")}</Link></li>
              <li><Link href="/terms" className="hover:text-intel-primary">{t("terms")}</Link></li>
              <li><Link href="/privacy" className="hover:text-intel-primary">{t("privacy")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">{t("contactCol")}</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              <li><a href={`mailto:${siteConfig.email.help}`} className="hover:text-intel-primary">{siteConfig.email.help}</a></li>
              {siteConfig.phones.map((p) => (
                <li key={p.tel}>
                  <a href={`tel:${p.tel}`} className="hover:text-intel-primary">{p.number}{p.label ? ` — ${p.label}` : ""}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-4">
            <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="min-h-11 min-w-11 flex items-center justify-center hover:text-intel-primary">
              <InstagramIcon size={22} />
            </a>
            <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="min-h-11 min-w-11 flex items-center justify-center hover:text-intel-primary">
              <FacebookIcon size={22} />
            </a>
            <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="min-h-11 min-w-11 flex items-center justify-center hover:text-intel-primary">
              <LinkedInIcon size={22} />
            </a>
          </div>
          <p className="text-sm text-white/60">{t("copyright", { year })}</p>
          <div className="flex gap-4 text-sm text-white/75">
            <Link href="/privacy" className="hover:text-intel-primary">{t("privacy")}</Link>
            <Link href="/terms" className="hover:text-intel-primary">{t("terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
