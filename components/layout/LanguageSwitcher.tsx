"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { localeLabels, locales, type Locale } from "@/i18n/routing";
import { Globe, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function LanguageSwitcher() {
  const t = useTranslations("language");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex min-h-11 items-center gap-1.5 px-2 text-sm text-intel-text hover:text-intel-primary transition-colors"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("label")}
      >
        <Globe size={18} aria-hidden />
        <span>{localeLabels[locale]}</span>
        <ChevronDown size={16} aria-hidden />
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-50 mt-1 min-w-[160px] rounded border border-intel-border bg-white py-1 shadow-lg"
        >
          {locales.map((l) => (
            <li key={l} role="option" aria-selected={l === locale}>
              <button
                type="button"
                className={`block w-full px-4 py-2.5 text-left text-sm hover:bg-intel-bg-alt ${l === locale ? "font-semibold text-intel-primary" : "text-intel-text"}`}
                onClick={() => {
                  router.replace(pathname, { locale: l });
                  setOpen(false);
                }}
              >
                {localeLabels[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
