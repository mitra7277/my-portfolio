import { scopes } from "./scope.js";
import guide from "./guide.json" with { type: "json" };
import { services } from "../src/data/services.js";
export const groups = [
  [
    "Website & software development",
    [1, 2, 3, 22, 26, 31, 36],
    0,
    "A working build, source files and a handover guide",
    "React, HTML, JavaScript",
    "Launch a customer-facing site or improve an existing application",
  ],
  [
    "AI & machine learning",
    [13, 40, 41],
    2,
    "A sample workflow, evaluation notes and limitations",
    "Python, model APIs",
    "Assess a prediction or assistant workflow before rollout",
  ],
  [
    "Automation & bots",
    [14, 37, 38],
    3,
    "Workflow diagram, tested script and setup notes",
    "Python, webhooks",
    "Reduce repetitive data transfers and manual replies",
  ],
  [
    "Data analytics & business intelligence",
    [4, 5, 6, 7, 39],
    5,
    "Structured sample output, definitions and validation checks",
    "SQL, Excel, Python",
    "Turn scattered business records into usable reports",
  ],
  [
    "Digital marketing & SEO",
    [8, 9, 10, 11, 12, 21, 33, 45],
    null,
    "A channel brief, publishing plan and measurement sheet",
    "Search Console, Analytics",
    "Reach buyers and track qualified enquiries",
  ],
  [
    "Design & content creation",
    [15, 16, 17, 23, 29, 30, 42, 43],
    null,
    "A concept, review draft and agreed export formats",
    "Figma, Canva",
    "Create consistent brand material across devices",
  ],
  [
    "E-commerce & digital products",
    [18, 24, 46],
    1,
    "Catalog outline, sample listing and launch checklist",
    "Storefront APIs, spreadsheets",
    "Organize a catalog and prepare listings for launch",
  ],
  [
    "Cloud, hosting & DevOps",
    [25, 27, 44, 49],
    null,
    "Configuration notes, validation report and recovery steps",
    "Git, hosting consoles",
    "Prepare an authorized environment for deployment",
  ],
  [
    "Business & administrative support",
    [19, 20, 28, 34, 35, 48],
    null,
    "A process checklist and agreed editable files",
    "Sheets, Docs",
    "Organize day-to-day operations and handoffs",
  ],
  [
    "Education & career support",
    [32, 47],
    null,
    "A review outline, learning materials and next steps",
    "Docs, Slides",
    "Prepare for interviews or structure a learning plan",
  ],
];
export const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
export const industries = [
  "Salon / Parlour",
  "Kirana / Retail",
  "Tuition / Coaching",
  "Gym / Fitness",
  "Clinic / Health",
  "Food Business",
  "Repair / Service",
  "Beauty & Events",
  "Real Estate",
  "Business Tools",
  "Websites",
  "Jobs & Career",
];
export const needs = [
  "Appointment scheduling",
  "Stock and sales tracking",
  "Fee reminders",
  "Membership renewals",
  "Appointment availability",
  "Menu enquiries",
  "Service bookings",
  "Event enquiries",
  "Property leads",
  "Expense reporting",
  "Online presence",
  "Application tracking",
];
export const primary = [1, 18, 32, 1, 1, 1, 14, 15, 1, 6, 1, 47];
export const categories = guide.map((c) => ({
  ...c,
  group: groups.findIndex((x) => x[1].includes(+c.num)),
  slug: slug(c.title),
}));
export const catalog = categories.flatMap((c) =>
  c.names.map((name, j) => {
    const id = c.num + "-" + String(j + 1).padStart(2, "0");
    const g = groups[c.group],
      s = services[g[2]];
    const scope = scopes[id];
    const projects = scope
      ? [scope.project]
      : id === "01-02"
        ? ["novabazaar"]
        : c.num === "03"
          ? ["changebeacon", "webfreedom-pro"]
          : s?.projectSlugs || [];
    const demo = { "01-09": "/industries/salon-parlour" }[id] || null;
    return {
      id,
      name,
      demo,
      slug: id + "-" + slug(name),
      category: c.title,
      num: c.num,
      group: c.group,
      description: c.description,
      subgroup: null,
      scope,
      deliverables: scope?.deliverables || g[3],
      technologies: g[4],
      use: scope?.use || g[5],
      projects,
      status: ["01-01", "01-03", "01-04", "01-11", "02-01"].includes(id)
        ? "Available for enquiry"
        : [40, 43].includes(+c.num)
          ? "Planned"
          : "Consultation",
      pricing: "Request a quote",
      related: c.names.filter((n) => n !== name).slice(0, 3),
      enquiry: "/contact",
    };
  }),
);
export const servicePath = (x) => "/services/" + x.slug;
export const businessNumber = "917808279271";
export function whatsapp(num, body) {
  return /^\d{8,15}$/.test(num)
    ? "https://wa.me/" + num + "?text=" + encodeURIComponent(body)
    : null;
}
export const career = "https://my-portfolio-five-flame-40.vercel.app/";
export const sitePages = {
  "/": "Web development & digital services",
  "/services": "Service directory",
  "/products": "Digital products",
  "/industries": "Industry solutions",
  "/projects": "Project archive",
  "/about": "About Mitranjan",
  "/contact": "Request a quote",
  "/pricing": "Project estimate",
  "/discover": "Service finder",
  "/khata-saathi": "KhataSaathi",
  "/privacy": "Privacy policy",
  "/terms": "Service terms",
  "/client-demo": "Client portal demo",
};
export const goals = [
  "Launch a website",
  "Automate tasks",
  "Understand my data",
  "Grow online sales",
  "Improve visibility",
];
export const goalGroups = [0, 2, 3, 6, 4];
export const features = [
  "Bookings",
  "AI support",
  "Reports",
  "Product catalog",
  "Landing page",
];
export function recommend(a) {
  const target = [0, 1, 3, 6, 0],
    business = primary[industries.indexOf(a[0])],
    goal = goalGroups[goals.indexOf(a[1])];
  const match = [
    /booking website/i,
    /chatbot/i,
    /dashboard/i,
    /product listing/i,
    /landing page development/i,
  ];
  const score = (x) =>
    (x.group === goal ? 8 : 0) +
    (+x.num === business ? 4 : 0) +
    a[2].reduce(
      (sum, f) =>
        sum +
        (match[features.indexOf(f)].test(x.name)
          ? 15
          : target[features.indexOf(f)] === x.group
            ? 2
            : 0),
      0,
    ) +
    ((a[3] === "Under ₹10k" || a[4] === "2 weeks") &&
    /landing page|setup/i.test(x.name)
      ? 3
      : 0);
  return catalog
    .filter((x) => x.status !== "Planned")
    .sort((a, b) => score(b) - score(a))
    .slice(0, 3);
}
