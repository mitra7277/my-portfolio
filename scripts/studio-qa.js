import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
import {
  industries,
  slug,
  catalog,
  categories,
  servicePath,
} from "../studio/data.js";
import { projects } from "../src/data/projects.js";
const base = process.env.QA_URL || "http://127.0.0.1:4288";
const out = process.env.QA_DIR || "../verification";
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: "chrome" }),
  ctx = await b.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  }),
  p = await ctx.newPage();
const errors = [],
  passed = [],
  axe = [];
p.setDefaultTimeout(10000);
p.on("pageerror", (e) => errors.push(e.message));
p.on("console", (m) => {
  if (m.type() === "error" && !m.text().includes("404"))
    errors.push(m.text().slice(0, 200));
});
p.on("request", (r) => {
  if (
    r.url().startsWith("http") &&
    !r.url().startsWith("http://127.0.0.1:") &&
    new URL(r.url()).origin !== base
  )
    errors.push("External request");
});
const button = (n) => p.getByRole("button", { name: n, exact: true }).first(),
  click = (n) => button(n).click(),
  see = (n) => p.getByText(n, { exact: false }).first().waitFor(),
  esc = () => p.keyboard.press("Escape"),
  fill = (name, v) => p.locator('[name="' + name + '"]').fill(v);
const note = (s) => {
  passed.push(s);
  console.log(s);
};
const go = async (url, privateBuild = false) => {
  const r = await p.goto((privateBuild ? process.env.PRIVATE_URL || "http://127.0.0.1:4289" : base) + url);
  assert.equal(r.status(), 200);
  await p.locator("main").waitFor();
  await p.evaluate(() => document.fonts.ready);
};
const shot = async (name) => {
  await p.waitForTimeout(200);
  await p.screenshot({ path: out + "/" + name + ".png", fullPage: false });
};
async function audit(name) {
  const result = await new AxeBuilder({ page: p })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  const v = result.violations.map((x) => [
    x.id,
    x.nodes.map((n) => [n.target, n.failureSummary]).slice(0, 3),
  ]);
  axe.push({
    name,
    violations: v,
    passedRules: result.passes.length,
    incomplete: result.incomplete.map((x) => x.id),
  });
  console.log(
    name,
    v.map((x) => x[0]),
  );
}
async function pdf(label, name) {
  const [d] = await Promise.all([p.waitForEvent("download"), click(label)]);
  const dest = out + "/" + name + ".pdf";
  await d.saveAs(dest);
  const file = fs.readFileSync(dest);
  assert.equal(file.subarray(0, 4).toString(), "%PDF");
  assert(file.length > 5000);
}
async function suite() {
  await go("/client-demo");
  await shot("client");
  await audit("Client desktop");
  await click("Collapse sidebar");
  await click("Expand sidebar");
  await click("Light mode");
  await shot("light");
  await audit("Client light");
  await click("Dark mode");
  await click("Pause motion");
  assert.equal(await p.locator("html").getAttribute("data-pause"), "yes");
  await click("Resume motion");
  await p.locator('[aria-label="Chart focus"]').selectOption("Balances");
  await see("43%");
  await p.locator(".legend").last().click();
  await see("57%");
  const opener = button("New quotation");
  await opener.focus();
  await p.keyboard.press("Enter");
  await p.locator("dialog").waitFor();
  for (const k of ["Shift+Tab", ...Array(9).fill("Tab")]) {
    await p.keyboard.press(k);
    assert(await p.evaluate(() => !!document.activeElement.closest("dialog")));
  }
  await esc();
  await p.locator("dialog").waitFor({ state: "detached" });
  assert(await opener.evaluate((el) => document.activeElement === el));
  note("Dialog keyboard traversal and focus restoration");
  await click("New quotation");
  await p.locator("dialog button.outline").first().click();
  await click("Approve & generate demo invoice");
  await pdf("Download sample invoice", "invoice");
  const id = (await p.locator("dialog h3").innerText()).split(" /")[0];
  for (const [kind, n] of [
    ["Advance", "24,000"],
    ["Milestone", "12,000"],
    ["Full", "₹0"],
  ]) {
    if (kind !== "Advance") {
      await click("Invoices");
      await click(id);
    }
    await p.locator("dialog select").selectOption(kind);
    await click("Preview demo checkout");
    if (kind === "Advance") {
      await shot("checkout");
      await audit("Checkout");
      await click("Back to invoice");
      await click("Preview demo checkout");
    }
    await click("Confirm demo payment");
    await see("Remaining demo balance ₹" + n.replace("₹", ""));
    if (kind === "Full") await pdf("Demo receipt", "receipt");
    await click("Payment history");
  }
  await p.reload();
  await see("Welcome back");
  await click("Invoices");
  await click(id);
  assert.equal(await button("Preview demo checkout").count(), 0);
  await esc();
  note(
    "Client sidebar, theme, pause, chart, approval, PDF invoice, checkout/back, three payments, reload, paid lock and receipt",
  );
  await click("Projects");
  await button("Timeline & requirements").click();
  await click("Simulate next milestone");
  await see("80%");
  await click("View deliverable");
  await esc();
  await click("Request revision");
  await fill("text", "Revise sample title");
  await click("Create demo ticket");
  await see("Revise sample title");
  await click("Resolve");
  await click("Reopen");
  await click("New ticket");
  await fill("text", "New demo test");
  await click("Create demo ticket");
  await click("Files");
  await click("Preview");
  await esc();
  await click("Quotations");
  await click("Review quote");
  await esc();
  await click("Messages");
  await fill("text", "Sample hello");
  await click("Send");
  await see("Sample hello");
  await click("Notifications");
  await click("Clear notifications");
  await see("All caught up");
  await esc();
  await click("Settings");
  await fill("first", "Priya");
  await click("Save settings");
  await see("Welcome back, Priya");
  await click("Reset Demo");
  await click("Restore sample data");
  await see("Welcome back, Aarav");
  await click("Invoices");
  await p.getByRole("searchbox").fill("nothinghere");
  await see("No matching records");
  note(
    "Project progress, file, revision, support lifecycle, existing quote, messaging, notifications, profile, reset and empty state",
  );
  await go("/");
  await shot("studio");
  await audit("Home");
  await click("हिं");
  await see("सेवाएँ देखें");
  await click("EN");
  await click("Services");
  await see("Browse all 599");
  await esc();
  await go("/services");
  await audit("Directory");
  await p.getByLabel("Search services").fill("किराने की दुकान में सामान का हिसाब");
  await see("KhataSaathi · Kirana");
  await p.getByLabel("Compare",{exact:true}).first().check()
  await p.getByLabel("Compare",{exact:true}).nth(1).check()
  await see("2/3")
  await click("Clear")
  await p.getByLabel("Search services").fill("novabazar")
  await see("NovaBazaar")
  note("Unified Hindi retail, service comparison and product typo")

  await p.getByLabel("Search services").fill("Business Website Development");
  await click("List view");
  await p.reload();
  await see("1 services");
  await click("Add to project");
  await go("/services/01-01-business-website-development");
  await see("Remove from project");
  await go("/pricing");
  await p.getByText("Booking", { exact: true }).click();
  await see("₹10,999");
  await pdf("Download estimate", "estimate");
  await audit("Pricing");
  await shot("pricing");
  assert(
    decodeURIComponent(
      await p
        .getByRole("link", { name: "Discuss on WhatsApp" })
        .getAttribute("href"),
    ).includes("Business Website Development"),
  );
  await click("Remove");
  await see("No additional services");
  await go("/discover");
  for (const n of [
    "Salon / Parlour",
    "Launch a website",
    "Bookings",
    "Under ₹10k",
    "2 weeks",
  ]) {
    await click(n);
    await click("Continue");
  }
  await click("Back");
  await click("Continue");
  await click("Add to project");
  await click("Continue");
  await click("Request a quote");
  await see("Project description");
  await fill("Name", "Sample User");
  await fill("Business", "Sample Co");
  await fill("Email or phone", "sample@example.org");
  await fill("Description", "Blue, green & white + sample");
  await p.getByRole("checkbox").check();
  await click("Prepare enquiry");
  const url = new URL(
    await p.getByRole("link", { name: "Open WhatsApp" }).getAttribute("href"),
  );
  assert.equal(url.pathname, "/917808279271");
  assert(url.searchParams.get("text").includes("Blue, green & white + sample"));
  assert(url.searchParams.get("text").includes("Salon / Parlour"));
  await p.locator("[name=Channel]").selectOption("Email");
  await click("Prepare enquiry");
  await see("Open Email");
  await audit("Contact");
  await click("Service assistant");
  await fill("goal", "salon website");
  await click("Ask");
  await see("These services");
  await p.locator("dialog").getByText("Pricing", { exact: true }).click();
  await see("Starter website estimate");
  await p.locator("dialog").getByRole("checkbox").check();
  assert(
    decodeURIComponent(
      await p.locator("dialog a.primary").getAttribute("href"),
    ).includes("salon website"),
  );
  await shot("assistant");
  await audit("Service assistant");
  await esc();
  await p.reload();
  await click("Service assistant");
  await see("Starter website estimate");
  await click("Clear conversation");
  await esc();
  note(
    "Home, Hindi switch, menu, directory persistence, cart, estimate, PDF, wizard back, chatbot, WhatsApp encoding and email draft",
  );
  for (const n of industries) {
    await go("/industries/" + slug(n));
    await p.locator(".khata button.outline").nth(1).click();
    await see("2 / 3");
    await p.getByRole("checkbox").check();
    await click("Reset");
    await see("1 / 3");
  }
  await shot("prototype");
  await audit("Prototype");
  note("All 12 KhataSaathi prototypes, filters and resets");
  await go("/admin-demo", true);
  await shot("admin");
  await audit("Local admin");
  for (const n of [
    "Clients",
    "Services",
    "Products",
    "Projects",
    "Enquiries",
    "Quotations",
    "Invoices",
    "Payments",
    "Support",
    "Pricing",
    "Features",
  ]) {
    await click(n);
    await click("Edit");
    await p.locator("dialog select").selectOption({ index: 1 });
    await click("Save demo record");
    if (n !== "Features") {
      await click("Add record");
      await fill("name", "New " + n);
      if (await p.locator("input[name=amount]").count())
        await fill("amount", "1250");
      await click("Save demo record");
      await see("New " + n);
    }
  }
  await click("Reset Demo");
  await click("Restore sample data");
  await see("Work queue");
  const response = await p.goto(base + "/admin-demo");
  assert.equal(response.status(), 404);
  await see("Page not found");
  note("All 11 admin editors, analytics, reset and commercial admin 404");
  for (const w of [320, 360, 390, 768, 1024, 1440]) {
    await p.setViewportSize({ width: w, height: 844 });
    for (const url of [
      "/",
      "/client-demo",
      "/services",
      "/pricing",
      "/khata-saathi",
      "/industries/salon-parlour",
      "/contact",
      "/admin-demo",
    ]) {
      await go(url, url === "/admin-demo");
      await p.waitForTimeout(100);
      if (
        await p.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        errors.push("overflow " + url + " " + w);
      if(url==="/"){
        const rect=await p.locator(".floating").boundingBox()
        assert(rect.y+rect.height<=844-78)
        await click("Service assistant")
        await fill("goal","kirana dukaan stock management")
        await click("Ask")
        await p.locator("dialog").getByText(/Kirana/).last().waitFor()
        assert(!(await p.locator("dialog").innerText()).includes("Marketing Campaign Management"))
        assert(await p.locator("dialog").evaluate(d=>d.scrollWidth<=d.clientWidth+1))
        await esc()
        if(w<=1024){await click("Open menu");await see("Browse all 599");await esc()}
      }
      if(url==="/pricing") {await p.getByLabel("Project size").selectOption("starter");await p.getByLabel("Pages").fill("2")}
      if(url==="/client-demo")assert(await p.locator(".scroll").evaluate(d=>{d.scrollLeft=1000;return d.scrollWidth<=d.clientWidth||d.scrollLeft>0}))
      if (w === 390 && ["/", "/client-demo"].includes(url)) {
        await shot(url === "/" ? "mobile-home" : "mobile-client");
        await audit("Mobile " + url);
        if (url === "/") {
          await click("Open menu");
          await see("Browse all 599");
          await esc();
        } else {
          await click("Open navigation");
          await p.locator("dialog").getByText("Payments").click();
          await see("Demo payment history");
        }
      }
    }
  }
  note("48 page-width combinations, mobile menus and Escape");
  for (const s of [
    ...catalog.map(servicePath),
    ...categories.map((c) => "/category/" + c.slug),
    ...projects.map((x) => "/projects/" + x.slug),
  ])
    assert(fs.existsSync("commercial-dist" + s + "/index.html"), s);
  note("599 service, 49 category and 25 project HTML paths present");
}
try {
  await suite();
} catch (e) {
  console.log((await p.locator("body").innerText()).slice(-700));
  errors.push(e.message.slice(0, 800));
  console.error(e);
} finally {
  fs.writeFileSync(
    out + "/browser.json",
    JSON.stringify({ passed, errors, axe }, null, 2),
  );
  console.log(errors);
  await b.close();
  if (errors.length || axe.some((x) => x.violations.length))
    process.exitCode = 1;
}
