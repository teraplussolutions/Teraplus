"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/lib/site";

const navItems = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/projects", key: "projects" },
  { href: "/industries", key: "industries" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-intel-border bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image src="/logo.png" alt="" width={44} height={44} className="rounded-full" />
          <span className="font-varino text-sm md:text-base tracking-wide text-intel-text hidden sm:block">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
          {navItems.map(({ href, key }) => (
            <Link
              key={key}
              href={href}
              className={`min-h-11 px-4 flex items-center text-sm font-medium transition-colors ${
                pathname === href || (href !== "/" && pathname.startsWith(href))
                  ? "text-intel-primary"
                  : "text-intel-text hover:text-intel-primary"
              }`}
            >
              {t(key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="lg:hidden min-h-11 min-w-11 flex items-center justify-center"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? t("closeMenu") : t("openMenu")}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-intel-border bg-white px-6 py-4" aria-label="Mobile">
          {navItems.map(({ href, key }) => (
            <Link
              key={key}
              href={href}
              onClick={() => setOpen(false)}
              className="block min-h-11 py-2 text-base font-medium text-intel-text hover:text-intel-primary"
            >
              {t(key)}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
