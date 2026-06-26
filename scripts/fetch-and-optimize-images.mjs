/**
 * Generates optimized service and project banner images.
 * Uses curated Unsplash royalty-free photos; falls back to hero slides on failure.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const heroDir = path.join(root, "public", "images", "hero");
const servicesDir = path.join(root, "public", "images", "services");
const projectsDir = path.join(root, "public", "images", "projects");

const heroFallbacks = [
  "slide-1.jpg",
  "slide-2.jpg",
  "slide-3.jpg",
  "slide-4.jpg",
  "slide-5.png",
];

// Unsplash (royalty-free) — technology / corporate themed
const unsplashPool = [
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80",
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80",
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1920&q=80",
  "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1920&q=80",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80",
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&q=80",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80",
];

const serviceSlugs = [
  "custom-software-development",
  "mobile-app-development",
  "android-development",
  "ios-development",
  "cross-platform-development",
  "website-development",
  "web-applications",
  "saas-development",
  "cloud-solutions",
  "digital-transformation",
  "it-consultancy",
  "technology-advisory",
  "business-automation",
  "erp-solutions",
  "crm-solutions",
  "ai-integration",
  "api-development",
  "database-design",
  "ui-ux-design",
  "devops",
  "managed-it-services",
  "technical-support",
  "network-infrastructure",
  "server-infrastructure",
  "cybersecurity",
  "system-integration",
  "maintenance-support",
];

const projectSlugs = [
  "healthcare-patient-portal",
  "ecommerce-omnichannel-platform",
  "manufacturing-production-dashboard",
  "logistics-fleet-tracking-system",
  "fintech-payment-api",
  "education-learning-management-system",
  "enterprise-crm-integration",
  "cloud-migration-modernization",
];

async function optimizeToJpeg(input, output) {
  await sharp(input)
    .resize(1920, 1080, { fit: "cover", withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(output);
}

async function fromUrl(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function fromHero(index) {
  const name = heroFallbacks[index % heroFallbacks.length];
  return fs.readFileSync(path.join(heroDir, name));
}

async function generateImage(outputPath, index) {
  const url = unsplashPool[index % unsplashPool.length];
  try {
    const buf = await fromUrl(url);
    await optimizeToJpeg(buf, outputPath);
    console.log(`  ✓ ${path.basename(outputPath)} (Unsplash)`);
  } catch {
    const buf = await fromHero(index);
    await optimizeToJpeg(buf, outputPath);
    console.log(`  ✓ ${path.basename(outputPath)} (hero fallback)`);
  }
}

fs.mkdirSync(servicesDir, { recursive: true });
fs.mkdirSync(projectsDir, { recursive: true });

console.log("Generating service images...");
for (let i = 0; i < serviceSlugs.length; i++) {
  await generateImage(path.join(servicesDir, `${serviceSlugs[i]}.jpg`), i);
}

console.log("Generating project images...");
for (let i = 0; i < projectSlugs.length; i++) {
  await generateImage(path.join(projectsDir, `${projectSlugs[i]}.jpg`), i + 3);
}

console.log("Done.");
