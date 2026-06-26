import { PageBanner } from "@/components/layout/PageBanner";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import type { ProjectContent, ServiceContent } from "@/lib/types/content";
import Image from "next/image";
import {
  Smartphone,
  Globe,
  Shield,
  Cloud,
  Code,
  Settings,
  type LucideIcon,
} from "lucide-react";

const benefitIcons: LucideIcon[] = [Code, Smartphone, Cloud, Shield, Globe, Settings];

export function ServicePageTemplate({
  service,
  projects,
  labels,
}: {
  service: ServiceContent;
  projects: ProjectContent[];
  labels: {
    benefits: string;
    process: string;
    technologies: string;
    portfolio: string;
    getInTouch: string;
    viewAll: string;
  };
}) {
  const related = projects.slice(0, 3);

  return (
    <>
      <PageBanner title={service.title} subtitle={service.tagline} image={service.image} />

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealOnScroll>
            <div className="max-w-3xl space-y-4 text-intel-muted leading-relaxed">
              {service.description.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-16 bg-intel-bg-alt">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealOnScroll>
            <h2 className="text-2xl font-bold text-intel-text">{labels.benefits}</h2>
          </RevealOnScroll>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.benefits.map((b, i) => {
              const Icon = benefitIcons[i % benefitIcons.length];
              return (
                <RevealOnScroll key={b.title}>
                  <div className="rounded border border-intel-border bg-white p-6 h-full hover:-translate-y-1 hover:shadow-md transition-all">
                    <Icon className="text-intel-primary mb-4" size={28} aria-hidden />
                    <h3 className="font-semibold text-intel-text">{b.title}</h3>
                    <p className="mt-2 text-sm text-intel-muted">{b.description}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealOnScroll>
            <h2 className="text-2xl font-bold">{labels.process}</h2>
          </RevealOnScroll>
          <ol className="mt-10 space-y-6 max-w-3xl">
            {service.process.map((step, i) => (
              <RevealOnScroll key={step.step}>
                <li className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-intel-primary text-white font-semibold text-sm">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-intel-text">{step.step}</h3>
                    <p className="mt-1 text-sm text-intel-muted">{step.description}</p>
                  </div>
                </li>
              </RevealOnScroll>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 bg-intel-bg-alt">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealOnScroll>
            <h2 className="text-2xl font-bold">{labels.technologies}</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {service.technologies.map((tech) => (
                <span key={tech} className="rounded border border-intel-border bg-white px-3 py-1.5 text-sm font-medium text-intel-text">
                  {tech}
                </span>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <RevealOnScroll className="flex justify-between items-end gap-4 flex-wrap">
              <h2 className="text-2xl font-bold">{labels.portfolio}</h2>
              <Link href="/projects" className="text-intel-primary font-medium hover:underline text-sm">
                {labels.viewAll}
              </Link>
            </RevealOnScroll>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((p) => (
                <RevealOnScroll key={p.slug}>
                  <Link href={`/projects/${p.slug}`} className="group block overflow-hidden rounded border border-intel-border hover:-translate-y-1 hover:shadow-lg transition-all">
                    <div className="relative h-36">
                      <Image src={p.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform" sizes="400px" />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold group-hover:text-intel-primary">{p.title}</h3>
                      <p className="mt-1 text-sm text-intel-muted line-clamp-2">{p.excerpt}</p>
                    </div>
                  </Link>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-intel-midnight text-white text-center">
        <div className="mx-auto max-w-2xl px-6">
          <RevealOnScroll>
            <h2 className="text-2xl font-bold">{service.title}</h2>
            <p className="mt-4 text-white/80">{service.tagline}</p>
            <div className="mt-8">
              <Button href="/contact">{labels.getInTouch}</Button>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}
