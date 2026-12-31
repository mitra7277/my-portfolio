import { categories, catalog, industries, needs, primary, servicePath, sitePages, slug, career } from "../studio/data.js";
import { projects } from "../src/data/projects.js";
import { personalInfo } from "../src/data/portfolio.js";

const esc = value => String(value ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const link = (path, label) => '<a href="' + esc(path.startsWith("/") && path !== "/" ? path.replace(/\/$/, "") + "/" : path) + '">' + esc(label) + '</a>';
const p = value => "<p>" + esc(value) + "</p>";
const list = (items, render) => "<ul>" + items.map(item => "<li>" + render(item) + "</li>").join("") + "</ul>";
const section = (title, body) => "<section><h2>" + esc(title) + "</h2>" + body + "</section>";
const categoryLinks = () => list(categories, c => link("/category/" + c.slug, c.title) + " — " + esc(c.description));
const industryLinks = () => list(industries, n => link("/industries/" + slug(n), n) + " — " + esc(needs[industries.indexOf(n)]));
const projectLinks = items => list(items, x => link("/projects/" + x.slug, x.name) + " — " + esc(x.shortDescription) + " (" + esc(x.status) + ")");
const serviceLinks = items => list(items, x => link(servicePath(x), x.name) + " — " + esc(x.status));

export function categoryDescription(c) {
  return c.description + " Explore " + c.names.slice(0, 3).join(", ") + ". Confirm scope and availability before booking.";
}

// Accessible initial HTML for the public route, derived from the same catalog
// as the interactive app. React replaces it on mount. No bot-specific content.
export function renderPublicPage(route, title, description) {
  let heading = title, body = "";
  const c = categories.find(x => route === "/category/" + x.slug);
  const j = industries.findIndex(n => route === "/industries/" + slug(n));
  if (c) {
    heading = c.title;
    body = p(c.description) + section("Services", serviceLinks(catalog.filter(x => x.num === c.num))) + p("Confirm scope and availability before booking.") + link("/contact", "Request a quote");
  } else if (j !== -1) {
    heading = industries[j] + " tools";
    body = p(needs[j]) + p("Open prototype. Consultation only; confirm scope and availability before booking.") + section("Related services", serviceLinks(catalog.filter(x => +x.num === primary[j]).slice(0, 6)));
  } else {
    switch (route) {
      case "/":
        heading = "Run your business your way.";
        body = p("Digital services & business solutions. From your first online store to a custom inventory dashboard, find tools that fit how your team works.") + link("/services", "Explore services") + section("Featured products", projectLinks([projects[0], projects[3], projects[4]])) + section("Browse by industry", industryLinks()) + section("Working together", list(["Share your business goal and constraints.", "Review a written scope, price and timeline.", "Check milestones and approve the handover."], esc));
        break;
      case "/services":
        heading = "Explore services";
        body = p(catalog.length + " services across " + categories.length + " categories. Confirm scope and availability before booking.") + section("Browse service categories", categoryLinks());
        break;
      case "/industries": body = industryLinks(); break;
      case "/products": body = link("/khata-saathi", "KhataSaathi") + projectLinks(projects.filter(x => ["Live", "Published", "Private Testing"].includes(x.status))); break;
      case "/projects": body = projectLinks(projects); break;
      case "/about": heading = personalInfo.name; body = section(personalInfo.role, personalInfo.about.map(p).join("")) + link(career, "Career portfolio"); break;
      case "/khata-saathi": body = p("Kaam aur business manage karne ke liye simple, customizable digital tools. KhataSaathi tools are Consultation Only.") + industryLinks(); break;
      case "/privacy": heading = "Privacy"; body = p("Preferences, project selections and sample records stay in this tab’s session storage. Reset Demo clears its sample changes. Use fictional details only. The enquiry form opens your email app for review. Your email provider handles any message you send. Hosting providers may process request logs. Send privacy requests to " + personalInfo.email + "."); break;
      case "/terms": body = p("Estimates are indicative. Delivery, rights, revisions, support and fees require a written agreement. Third-party services may have separate costs. Demos create no orders or payment obligations."); break;
      default: body = p(description) + link("/services", "Explore services") + " · " + link("/projects", "View project archive") + " · " + link("/terms", "Service terms");
    }
  }
  const nav = Object.entries(sitePages).filter(([path]) => path !== "/client-demo").map(([path, label]) => link(path, label)).join(" · ");
  return '<div class="site"><header class="container"><nav aria-label="Main navigation">' + nav + '</nav></header><main id="main" class="container stack"><h1>' + esc(heading) + '</h1>' + body + '</main></div>';
}
