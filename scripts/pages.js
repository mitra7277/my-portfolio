import fs from "node:fs";
import {
  sitePages,
  catalog,
  servicePath,
  industries,
  slug,
  categories,
} from "../studio/data.js";
import { projects } from "../src/data/projects.js";
import { renderPublicPage, categoryDescription } from "./seo-content.js";
const local = process.argv[2] === "private";
const dir = local ? "local-preview" : "commercial-dist";
const url =
  (process.env.CONTEXT === "production" ? process.env.URL :
    process.env.DEPLOY_PRIME_URL || process.env.URL) || "http://127.0.0.1:4288";
const origin = new URL(url).origin;
const template = fs.readFileSync(dir + "/index.html", "utf8");
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const list = [];
function page(
  route,
  title,
  desc = "Explore " +
    title +
    " with Mitranjan Kumar. Review examples, build a brief and request a tailored estimate.",
  index = true,
  service = false,
) {
  const address = origin + route + (route === "/" ? "" : "/");
  const full = esc(title) + " | Mitranjan Studio";
  const ld = JSON.stringify(
    service
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: title,
          provider: { "@type": "Person", name: "Mitranjan Kumar" },
          url: address,
        }
      : {
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Mitranjan Kumar",
          url: origin,
        },
  );
  const meta =
    "<title>" +
    full +
    '</title><meta name="description" content="' +
    esc(desc) +
    '"><link rel="canonical" href="' +
    address +
    '"><meta property="og:url" content="' +
    address +
    '"><meta property="og:type" content="website"><meta property="og:title" content="' +
    full +
    '"><meta property="og:description" content="' +
    esc(desc) +
    '"><meta property="og:image" content="' +
    origin +
    '/project-shots/bizagent-ai.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="' +
    full +
    '"><script type="application/ld+json">' +
    ld +
    "</script>" +
    (!index || local || process.env.CONTEXT !== "production"
      ? '<meta name="robots" content="noindex,follow">'
      : "");
  const assets = fs.readdirSync(dir + "/assets");
  const hints =
    assets
      .filter((x) =>
        (route === "/" && x.startsWith("estimate-")) || x.startsWith(route === "/client-demo" ? "Portal-" : "Site-"),
      )
      .map((x) => '<link rel="modulepreload" href="/assets/' + x + '">')
      .join("") +
    assets
      .filter((x) => x.startsWith("inter-latin-wght-normal-") || (route === "/" && x.startsWith("manrope-latin-wght-normal-")))
      .map(
        (x) =>
          '<link rel="preload" href="/assets/' +
          x +
          '" as="font" type="font/woff2" crossorigin>',
      )
      .join("");
  const out = template
    .replace("</head>", hints + "</head>")
    .replace(/<title>.*?<\/title>/, () => meta)
    .replace('<div id="root"></div>', () => index ? '<div id="root">' + renderPublicPage(route, title, desc) + '</div>' : '<div id="root"></div>');
  if (route === "/404") fs.writeFileSync(dir + "/404.html", out);
  else {
    fs.mkdirSync(dir + route, { recursive: true });
    fs.writeFileSync(dir + route + "/index.html", out);
  }
  if (index) list.push(address);
}
for (const [r, t] of Object.entries(sitePages))
  page(r, t, undefined, r !== "/client-demo");
for (const x of catalog)
  page(
    servicePath(x),
    x.name,
    x.name + " · " + x.use + (x.scope ? ". " + x.deliverables : ""),
    false,
    true,
  );
for (const x of categories)
  page("/category/" + x.slug, x.title, categoryDescription(x), true, true);
for (const x of industries) page("/industries/" + slug(x), x + " tools");
for (const x of projects)
  page("/projects/" + x.slug, x.name, x.shortDescription, false);
if (local) page("/admin-demo", "Local admin demo", undefined, false);
page("/404", "Page not found", undefined, false);
fs.writeFileSync(
  dir + "/robots.txt",
  local
    ? "User-agent: *\nDisallow: /"
    : "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml",
);
fs.writeFileSync(
  dir + "/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    list.map((s) => "<url><loc>" + s + "</loc></url>").join("") +
    "</urlset>",
);
console.log(dir, list.length, "indexed routes");
