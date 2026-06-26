import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const baseDir = join(root, "lib/data/locales/_base");
const localesDir = join(root, "lib/data/locales");
const locales = ["mk", "fr", "es", "de", "el", "sq", "sr"];

function deepMerge(base, overlay) {
  if (overlay === undefined || overlay === null) return base;
  if (Array.isArray(base)) {
    if (!Array.isArray(overlay)) return overlay;
    return base.map((item, i) =>
      typeof item === "object" && item !== null && !Array.isArray(item)
        ? deepMerge(item, overlay[i])
        : overlay[i] !== undefined
          ? overlay[i]
          : item,
    );
  }
  if (typeof base === "object" && base !== null) {
    const result = { ...base };
    for (const key of Object.keys(overlay)) {
      if (
        typeof base[key] === "object" &&
        base[key] !== null &&
        !Array.isArray(base[key]) &&
        typeof overlay[key] === "object" &&
        overlay[key] !== null &&
        !Array.isArray(overlay[key])
      ) {
        result[key] = deepMerge(base[key], overlay[key]);
      } else {
        result[key] = overlay[key];
      }
    }
    return result;
  }
  return overlay;
}

function serialize(obj, indent = 0) {
  const pad = "  ".repeat(indent);
  const padInner = "  ".repeat(indent + 1);
  if (obj === null) return "null";
  if (typeof obj === "string") return JSON.stringify(obj);
  if (typeof obj === "number" || typeof obj === "boolean") return String(obj);
  if (Array.isArray(obj)) {
    if (obj.length === 0) return "[]";
    const items = obj.map((v) => `${padInner}${serialize(v, indent + 1)}`);
    return `[\n${items.join(",\n")}\n${pad}]`;
  }
  const entries = Object.entries(obj).map(
    ([k, v]) => `${padInner}${JSON.stringify(k)}: ${serialize(v, indent + 1)}`,
  );
  return `{\n${entries.join(",\n")}\n${pad}}`;
}

function writeTsExport(filePath, exportName, data) {
  const content = `import type { ${exportName.includes("services") ? "ServiceContent" : exportName.includes("industries") ? "IndustryContent" : exportName.includes("projects") ? "ProjectContent" : exportName.includes("about") ? "AboutContent" : "LegalContent"} } from "@/lib/types/content";

export const ${exportName} = ${serialize(data)} as ${exportName.includes("services") ? "Record<string, ServiceContent>" : exportName.includes("industries") ? "IndustryContent[]" : exportName.includes("projects") ? "ProjectContent[]" : exportName.includes("about") ? "AboutContent" : "LegalContent"};
`;
  writeFileSync(filePath, content, "utf8");
}

function loadJson(path) {
  if (!existsSync(path)) return null;
  return JSON.parse(readFileSync(path, "utf8"));
}

for (const locale of locales) {
  const transDir = join(localesDir, "_translations", locale);
  const localeDir = join(localesDir, locale);
  mkdirSync(localeDir, { recursive: true });

  const services = deepMerge(
    loadJson(join(baseDir, "services.json")),
    loadJson(join(transDir, "services.json")) ?? {},
  );
  const industries = deepMerge(
    loadJson(join(baseDir, "industries.json")),
    loadJson(join(transDir, "industries.json")) ?? [],
  );
  const projects = deepMerge(
    loadJson(join(baseDir, "projects.json")),
    loadJson(join(transDir, "projects.json")) ?? [],
  );
  const about = deepMerge(
    loadJson(join(baseDir, "about.json")),
    loadJson(join(transDir, "about.json")) ?? {},
  );
  const legal = deepMerge(
    loadJson(join(baseDir, "legal.json")),
    loadJson(join(transDir, "legal.json")) ?? {},
  );

  writeTsExport(join(localeDir, "services.ts"), "services", services);
  writeTsExport(join(localeDir, "industries.ts"), "industriesList", industries);
  writeTsExport(join(localeDir, "projects.ts"), "projectsList", projects);
  writeTsExport(join(localeDir, "about.ts"), "about", about);
  writeTsExport(join(localeDir, "legal.ts"), "legal", legal);

  const indexContent = `export { services } from "./services";
export { industriesList } from "./industries";
export { projectsList } from "./projects";
export { about } from "./about";
export { legal } from "./legal";
`;
  writeFileSync(join(localesDir, `${locale}.ts`), indexContent, "utf8");
  console.log(`Generated locale: ${locale}`);
}
