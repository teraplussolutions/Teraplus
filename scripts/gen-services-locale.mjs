import { writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { frServices } from "./service-translations-fr.mjs";
import { esServices } from "./service-translations-es.mjs";
import { deServices } from "./service-translations-de.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const outBase = join(__dirname, "../lib/data/locales");

const processMeta = {
  fr: {
    steps: [
      "Découverte et exigences",
      "Architecture et planification",
      "Conception et développement",
      "Tests et déploiement",
      "Support et optimisation",
    ],
    intro:
      "Nous commençons par des ateliers structurés pour comprendre vos objectifs métier, les besoins des utilisateurs et les contraintes techniques pour ",
    rest: [
      "Notre équipe définit l'architecture de la solution, la feuille de route, les jalons et les indicateurs de succès alignés sur vos priorités opérationnelles.",
      "Nous exécutons en sprints agiles avec des démonstrations régulières, un suivi transparent de l'avancement et une assurance qualité continue tout au long du développement.",
      "Des tests rigoureux, une validation de sécurité et un déploiement par étapes garantissent un lancement stable avec un impact minimal sur vos opérations.",
      "La surveillance post-lancement, l'optimisation des performances et le support continu maintiennent votre solution fiable, sécurisée et adaptée à l'évolution de vos besoins.",
    ],
  },
  es: {
    steps: [
      "Descubrimiento y requisitos",
      "Arquitectura y planificación",
      "Diseño y desarrollo",
      "Pruebas y despliegue",
      "Soporte y optimización",
    ],
    intro:
      "Comenzamos con talleres estructurados para comprender sus objetivos de negocio, las necesidades de los usuarios y las restricciones técnicas para ",
    rest: [
      "Nuestro equipo define la arquitectura de la solución, la hoja de ruta, los hitos y las métricas de éxito alineadas con sus prioridades operativas.",
      "Ejecutamos en sprints ágiles con demostraciones regulares, seguimiento transparente del progreso y aseguramiento de calidad continuo durante todo el desarrollo.",
      "Pruebas rigurosas, validación de seguridad y despliegue por fases garantizan un lanzamiento estable con mínima interrupción de sus operaciones.",
      "El monitoreo post-lanzamiento, la optimización del rendimiento y el soporte continuo mantienen su solución fiable, segura y alineada con necesidades en evolución.",
    ],
  },
  de: {
    steps: [
      "Analyse und Anforderungen",
      "Architektur und Planung",
      "Design und Entwicklung",
      "Tests und Bereitstellung",
      "Support und Optimierung",
    ],
    intro:
      "Wir beginnen mit strukturierten Workshops, um Ihre Geschäftsziele, Benutzeranforderungen und technischen Rahmenbedingungen für ",
    rest: [
      "Unser Team definiert die Lösungsarchitektur, den Lieferplan, Meilensteine und Erfolgskennzahlen im Einklang mit Ihren operativen Prioritäten.",
      "Wir arbeiten in agilen Sprints mit regelmäßigen Demos, transparenter Fortschrittsverfolgung und kontinuierlicher Qualitätssicherung während des gesamten Builds.",
      "Rigorose Tests, Sicherheitsvalidierung und schrittweise Bereitstellung sorgen für einen stabilen Start mit minimaler Störung Ihrer Abläufe.",
      "Monitoring nach dem Launch, Performance-Tuning und laufender Support halten Ihre Lösung zuverlässig, sicher und an sich entwickelnde Anforderungen angepasst.",
    ],
  },
};

function esc(s) {
  return JSON.stringify(s);
}

function buildProcessBlock(locale) {
  const m = processMeta[locale];
  return `const processFor = (serviceName: string): ServiceProcessStep[] => [
  {
    step: ${esc(m.steps[0])},
    description: \`${m.intro}\${serviceName.toLowerCase()}.\`,
  },
  { step: ${esc(m.steps[1])}, description: ${esc(m.rest[0])} },
  { step: ${esc(m.steps[2])}, description: ${esc(m.rest[1])} },
  { step: ${esc(m.steps[3])}, description: ${esc(m.rest[2])} },
  { step: ${esc(m.steps[4])}, description: ${esc(m.rest[3])} },
];`;
}

function genBenefits(benefits) {
  return benefits
    .map(
      (b) =>
        `      { title: ${esc(b.title)}, description: ${esc(b.description)} }`,
    )
    .join(",\n");
}

function genFile(locale, services) {
  const dir = join(outBase, locale);
  mkdirSync(dir, { recursive: true });
  const body = Object.entries(services)
    .map(
      ([slug, data]) => `  ${esc(slug)}: {
    title: ${esc(data.title)},
    tagline: ${esc(data.tagline)},
    description: [
      ${data.description.map(esc).join(",\n      ")},
    ],
    benefits: [
${genBenefits(data.benefits)},
    ],
    process: processFor(${esc(data.title)}),
  }`,
    )
    .join(",\n\n");

  const content = `import type { ServiceContent, ServiceProcessStep } from "@/lib/types/content";

${buildProcessBlock(locale)}

export const serviceOverrides: Record<string, Partial<ServiceContent>> = {
${body},
};
`;
  writeFileSync(join(dir, "services.ts"), content, "utf8");
  console.log(`Generated ${locale}/services.ts (${Object.keys(services).length} services)`);
}

genFile("fr", frServices);
genFile("es", esServices);
genFile("de", deServices);
