import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { projects } from "../src/data/projects.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const origin = "https://my-portfolio-five-flame-40.vercel.app";
const urls = [
  `${origin}/`,
  ...projects.map((project) => `${origin}/projects/${encodeURIComponent(project.slug)}/`),
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map((url) => `  <url><loc>${url}</loc></url>`)
  .join("\n")}\n</urlset>\n`;
const output = resolve(root, "public", "sitemap.xml");

await mkdir(dirname(output), { recursive: true });
await writeFile(output, xml, "utf8");
console.log(`Generated sitemap with ${urls.length} URLs.`);
