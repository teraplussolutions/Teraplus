/**
 * Generates complete el, sq, sr locale companion files.
 * Run: node scripts/generate-el-sq-sr.mjs
 */
import { writeFileSync, mkdirSync, readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const localesDir = join(__dirname, "../lib/data/locales");
const baseDir = join(localesDir, "_base");

function serialize(obj, indent = 0) {
  const pad = "  ".repeat(indent);
  const padInner = "  ".repeat(indent + 1);
  if (obj === null) return "null";
  if (typeof obj === "string") return JSON.stringify(obj);
  if (typeof obj === "number" || typeof obj === "boolean") return String(obj);
  if (Array.isArray(obj)) {
    if (obj.length === 0) return "[]";
    return `[\n${obj.map((v) => `${padInner}${serialize(v, indent + 1)}`).join(",\n")}\n${pad}]`;
  }
  const entries = Object.entries(obj).map(
    ([k, v]) => `${padInner}${JSON.stringify(k)}: ${serialize(v, indent + 1)}`,
  );
  return `{\n${entries.join(",\n")}\n${pad}}`;
}

function write(rel, content) {
  const fp = join(localesDir, rel);
  mkdirSync(dirname(fp), { recursive: true });
  writeFileSync(fp, content, "utf8");
}

function writeOverrideFile(locale, name, exportName, typeName, data) {
  write(
    `${locale}/${name}.ts`,
    `import type { ${typeName} } from "@/lib/types/content";\n\nexport const ${exportName} = ${serialize(data)};\n`,
  );
}

function writeServicesFile(locale, overrides) {
  const entries = Object.entries(overrides)
    .map(([slug, o]) => {
      const lines = [
        `  ${JSON.stringify(slug)}: {`,
        `    title: ${JSON.stringify(o.title)},`,
        `    tagline: ${JSON.stringify(o.tagline)},`,
        `    description: ${serialize(o.description, 2)},`,
        `    benefits: ${serialize(o.benefits, 2)},`,
        `    process: makeProcess(${JSON.stringify(o.title)}),`,
        `  },`,
      ];
      return lines.join("\n");
    })
    .join("\n");

  write(
    `${locale}/services.ts`,
    `import type { ServiceContent } from "@/lib/types/content";
import { makeProcess } from "./process";

export const serviceOverrides: Record<string, Partial<ServiceContent>> = {
${entries}
};
`,
  );
}

// Load translation bundles from JSON files co-located with this script
const locales = ["el", "sq", "sr"];
for (const locale of locales) {
  const dataPath = join(__dirname, `locale-data/${locale}.json`);
  const data = JSON.parse(readFileSync(dataPath, "utf8"));

  if (data.about) writeOverrideFile(locale, "about", "aboutOverride", "AboutContent", data.about);
  if (data.legal) writeOverrideFile(locale, "legal", "legalOverride", "LegalContent", data.legal);
  if (data.industries)
    writeOverrideFile(locale, "industries", "industryOverrides", "Record<string, Partial<IndustryContent>>", data.industries);
  if (data.projects)
    writeOverrideFile(locale, "projects", "projectOverrides", "Record<string, Partial<ProjectContent>>", data.projects);
  if (data.services) writeServicesFile(locale, data.services);

  console.log(`Generated ${locale} locale files`);
}

console.log("Done.");
