import { PageBanner } from "@/components/layout/PageBanner";
import { RevealOnScroll } from "@/components/motion/RevealOnScroll";
import type { LegalSection } from "@/lib/types/content";

export function LegalPageTemplate({
  title,
  sections,
  lastUpdated,
}: {
  title: string;
  sections: LegalSection[];
  lastUpdated: string;
}) {
  return (
    <>
      <PageBanner title={title} />
      <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
        <p className="text-sm text-intel-muted mb-10">{lastUpdated}</p>
        <div className="space-y-10">
          {sections.map((section) => (
            <RevealOnScroll key={section.title}>
              <section>
                <h2 className="text-xl font-bold text-intel-text">{section.title}</h2>
                <p className="mt-4 text-intel-muted leading-relaxed">{section.content}</p>
              </section>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </>
  );
}
