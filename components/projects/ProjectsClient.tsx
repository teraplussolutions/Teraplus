"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PageBanner } from "@/components/layout/PageBanner";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import type { IndustryContent, ProjectContent, ServiceContent } from "@/lib/types/content";

export function ProjectsClient({
  projects,
  industries,
  services,
}: {
  projects: ProjectContent[];
  industries: IndustryContent[];
  services: Record<string, ServiceContent>;
}) {
  const t = useTranslations("common");
  const tp = useTranslations("projectsPage");
  const [industry, setIndustry] = useState("all");
  const [service, setService] = useState("all");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (industry !== "all" && p.industrySlug !== industry) return false;
      if (service !== "all" && !p.serviceSlugs.includes(service)) return false;
      return true;
    });
  }, [projects, industry, service]);

  return (
    <>
      <PageBanner title={t("portfolio")} subtitle={tp("subtitle")} />
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-wrap gap-4 mb-10">
          <label className="flex items-center gap-2 text-sm">
            <span className="font-medium text-intel-text">{t("filterIndustry")}:</span>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="min-h-11 rounded border border-intel-border px-3 bg-white"
            >
              <option value="all">{t("filterAll")}</option>
              {industries.map((i) => (
                <option key={i.slug} value={i.slug}>{i.title}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <span className="font-medium text-intel-text">{t("filterService")}:</span>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="min-h-11 rounded border border-intel-border px-3 bg-white"
            >
              <option value="all">{t("filterAll")}</option>
              {Object.entries(services).map(([slug, s]) => (
                <option key={slug} value={slug}>{s.title}</option>
              ))}
            </select>
          </label>
        </div>

        {filtered.length === 0 ? (
          <p className="text-intel-muted">{t("noResults")}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <RevealOnScroll key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="group block overflow-hidden rounded border border-intel-border bg-white hover:-translate-y-1 hover:shadow-lg transition-all"
                >
                  <div className="relative h-44">
                    <Image src={p.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="400px" />
                  </div>
                  <div className="p-5">
                    <h2 className="font-semibold text-intel-text group-hover:text-intel-primary">{p.title}</h2>
                    <p className="mt-2 text-sm text-intel-muted line-clamp-3">{p.excerpt}</p>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
