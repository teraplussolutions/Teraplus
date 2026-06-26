import { writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const outDir = join(root, "lib/data/locales/_base");

mkdirSync(outDir, { recursive: true });

async function main() {
  const { servicesEn } = await import("../lib/data/services.en.ts");
  const { industriesEn } = await import("../lib/data/industries.en.ts");
  const { projectsEn } = await import("../lib/data/projects.en.ts");
  const { aboutEn } = await import("../lib/data/about.en.ts");
  const { legalEn } = await import("../lib/data/legal.en.ts");

  writeFileSync(join(outDir, "services.json"), JSON.stringify(servicesEn, null, 2));
  writeFileSync(join(outDir, "industries.json"), JSON.stringify(industriesEn, null, 2));
  writeFileSync(join(outDir, "projects.json"), JSON.stringify(projectsEn, null, 2));
  writeFileSync(join(outDir, "about.json"), JSON.stringify(aboutEn, null, 2));
  writeFileSync(join(outDir, "legal.json"), JSON.stringify(legalEn, null, 2));
  console.log("Exported English base JSON to", outDir);
}

main().catch(console.error);
