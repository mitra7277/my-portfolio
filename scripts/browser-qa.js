import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../src/data/projects.js";
import { demoIndustries, services } from "../src/data/services.js";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const screenshots = resolve(process.env.PORTFOLIO_SCREENSHOT_DIR || resolve(root, "docs", "screenshots"));
const baseURL = process.env.PORTFOLIO_TEST_URL || "http://127.0.0.1:5173";
const beforeURL = process.env.PORTFOLIO_BEFORE_URL;
const chromePath = process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const browser = await chromium.launch({ headless: true, executablePath: chromePath });
const errors = [];

await mkdir(screenshots, { recursive: true });

try {
  if (beforeURL) {
    const beforeDesktop = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    const beforeResponse = await beforeDesktop.goto(beforeURL, { waitUntil: "domcontentloaded", timeout: 30000 });
    assert.ok(beforeResponse && beforeResponse.status() < 400, `before page returned HTTP ${beforeResponse?.status() ?? "no response"}`);
    await beforeDesktop.screenshot({ path: resolve(screenshots, "portfolio-before-desktop.png") });
    await beforeDesktop.setViewportSize({ width: 390, height: 844 });
    await beforeDesktop.screenshot({ path: resolve(screenshots, "portfolio-before-mobile.png") });
    await beforeDesktop.close();
  }

  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  const page = await desktop.newPage();
  page.on("pageerror", (error) => errors.push(error.message));

  const response = await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  assert.equal(response?.status(), 200, "homepage should load successfully");
  assert.match(await page.title(), /Mitranjan Kumar/);
  assert.equal(await page.locator("h1").first().isVisible(), true, "hero heading should be visible");
  assert.equal(await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), true);
  if (process.env.EXPECT_COMMERCIAL_PREVIEW === "true") {
    assert.equal(await page.locator("#services").count(), 0, "private preview sections should not load with the initial viewport");
  }
  assert.equal(
    await page.locator(".hero-orbit-track-a").evaluate((element) => getComputedStyle(element).animationName),
    "none",
    "reduced-motion preference should disable decorative animation",
  );
  await page.getByRole("button", { name: "Pause decorative motion" }).click();
  assert.equal(await page.locator(".motion-toggle").getAttribute("aria-pressed"), "true");
  await page.getByRole("button", { name: "Resume decorative motion" }).click();
  assert.equal(await page.locator(".motion-toggle").getAttribute("aria-pressed"), "false");
  assert.equal(await page.locator(".projects-section .project-card").count(), 0, "archive cards should wait until the project section approaches the viewport");
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await page.locator(".projects-section .project-card").first().waitFor();
  assert.equal(await page.locator(".projects-section .project-card").count(), 25, "all projects should render");
  const resumeResponse = await page.request.get(`${baseURL}/resume.pdf`);
  assert.equal(resumeResponse.status(), 200, "the existing resume download should remain available");
  assert.match(resumeResponse.headers()["content-type"], /application\/pdf/);
  assert.equal((await resumeResponse.body()).subarray(0, 5).toString(), "%PDF-", "the resume should be a valid PDF");
  const sitemapResponse = await page.request.get(`${baseURL}/sitemap.xml`);
  assert.equal(sitemapResponse.status(), 200, "the generated sitemap should be served");
  assert.equal((await sitemapResponse.text()).match(/<url>/g)?.length, 26, "the sitemap should include the home and every project route");
  assert.equal((await page.request.get(`${baseURL}/robots.txt`)).status(), 200, "robots.txt should be served");
  if (process.env.EXPECT_COMMERCIAL_PREVIEW === "true") {
    await page.locator(".commercial-preview-boundary").scrollIntoViewIfNeeded();
    await page.locator("#services").waitFor();
    await page.locator("#pricing").waitFor();
    assert.equal(await page.locator("#services").count(), 1, "private preview should show service details");
    assert.equal(await page.locator("#pricing").count(), 1, "private preview should show draft pricing");
    await page.locator("#services").scrollIntoViewIfNeeded();
    assert.equal(await page.locator("#services .service-card").count(), services.length, "all service categories should be listed");
    await page.getByRole("button", { name: "Services", exact: true }).click();
    assert.equal(await page.locator("#services-mega-menu a").count(), 9, "services menu should include eight offerings and its overview link");
    await page.locator("#services-mega-menu").getByRole("link", { name: "Explore services" }).click();
    await page.waitForFunction(() => {
      const top = document.querySelector("#services")?.getBoundingClientRect().top;
      return typeof top === "number" && top >= 60 && top <= 120;
    });
    await page.getByRole("button", { name: "Services", exact: true }).click();
    await page.keyboard.press("Escape");
    await page.locator(".pricing-draft-note").scrollIntoViewIfNeeded();
    assert.match(await page.locator(".pricing-draft-note").textContent(), /drafts/i);
    let previousEstimate = await page.locator(".estimate-value").textContent();
    await page.evaluate(() => {
      const estimate = document.querySelector(".estimate-value");
      window.__estimatorUpdateMs = null;
      window.__estimatorObserver = new MutationObserver(() => {
        window.__estimatorUpdateMs = performance.now() - window.__estimatorStart;
        window.__estimatorObserver.disconnect();
      });
      window.__estimatorObserver.observe(estimate, { childList: true, characterData: true, subtree: true });
      window.__estimatorStart = performance.now();
    });
    await page.locator("#estimate-pages").fill("8");
    await page.waitForFunction(() => Number.isFinite(window.__estimatorUpdateMs));
    const estimatorUpdateMs = await page.evaluate(() => window.__estimatorUpdateMs);
    assert.ok(estimatorUpdateMs < 250, `pricing estimate should update promptly (${estimatorUpdateMs.toFixed(1)} ms)`);
    previousEstimate = await page.locator(".estimate-value").textContent();
    for (const type of ["starter", "business", "premium", "ecommerce"]) {
      await page.locator("#estimate-type").selectOption(type);
      const nextEstimate = await page.locator(".estimate-value").textContent();
      assert.notEqual(nextEstimate, previousEstimate, `${type} project type should update the estimate`);
      previousEstimate = nextEstimate;
    }
    for (const complexity of ["simple", "custom", "detailed"]) {
      await page.locator(`#pricing input[name="complexity"][value="${complexity}"]`).check();
      const nextEstimate = await page.locator(".estimate-value").textContent();
      assert.notEqual(nextEstimate, previousEstimate, `${complexity} complexity should update the estimate`);
      previousEstimate = nextEstimate;
    }
    const featureInputs = page.locator("#pricing .estimator-features input[type='checkbox']");
    assert.equal(await featureInputs.count(), 8, "all eight estimate add-ons should be available");
    for (let index = 0; index < await featureInputs.count(); index += 1) {
      await featureInputs.nth(index).check();
    }
    assert.equal(await page.locator("#pricing .maintenance-note").isVisible(), true, "maintenance should be quoted separately");
    const demoChoices = page.locator(".demo-choice");
    assert.equal(await demoChoices.count(), demoIndustries.length, "all demo concepts should be available");
    for (let index = 0; index < demoIndustries.length; index += 1) {
      await demoChoices.nth(index).click();
      assert.equal(await demoChoices.nth(index).getAttribute("aria-pressed"), "true", `${demoIndustries[index].id} demo should activate`);
    }
    assert.equal(await page.locator(".demo-mock-cta").isDisabled(), true, "concept demos should not initiate transactions");
  } else {
    assert.equal(await page.locator("#services").count(), 0, "commercial preview sections should be gated by default");
  }

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: resolve(screenshots, "portfolio-after-desktop.png") });

  const axe = await new AxeBuilder({ page }).analyze();
  if (axe.violations.length) {
    console.error(JSON.stringify(axe.violations.map((item) => ({
      id: item.id,
      help: item.help,
      nodes: item.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
    })), null, 2));
  }
  assert.equal(axe.violations.length, 0, `accessibility violations: ${axe.violations.map((item) => `${item.id}: ${item.help}`).join("; ")}`);

  await page.evaluate(() => {
    navigator.clipboard.writeText = async (value) => { window.__contactClipboard = value; };
  });
  await page.locator("#contact-name").fill("Preview Visitor");
  await page.locator("#contact-email").fill("visitor@example.test");
  await page.locator("#contact-message").fill("Please share a sample project brief.");
  await page.locator("#contact input[name='consent']").check();
  await page.locator("#contact .contact-actions button").nth(1).click();
  await page.locator("#contact [role='status']").waitFor();
  assert.match(await page.locator("#contact [role='status']").innerText(), /copied/i);
  assert.match(await page.evaluate(() => window.__contactClipboard), /Preview Visitor/);

  const search = page.locator("#projects input[type='search']");
  await search.fill("Agri-Rent");
  assert.equal(await page.locator(".projects-section .project-card").count(), 1, "search should narrow the archive");
  assert.match(await page.locator(".projects-section .project-card h3").innerText(), /Agri-Rent/);
  await search.fill("");

  await page.getByRole("button", { name: "AI Agents & Automation", exact: true }).last().click();
  const categoryNames = await page.locator(".projects-section .project-category").allTextContents();
  assert.ok(categoryNames.length > 0);
  assert.ok(categoryNames.every((name) => name.trim() === "AI Agents & Automation"), "category filtering should only show matching projects");

  await page.getByRole("button", { name: "Work" }).click();
  await page.locator("#work-mega-menu").getByRole("link", { name: "All projects" }).click();
  await page.waitForFunction(() => {
    const top = document.querySelector("#projects")?.getBoundingClientRect().top;
    return typeof top === "number" && top >= 60 && top <= 120;
  });
  await page.getByRole("button", { name: "Work" }).click();
  await page.locator("#work-mega-menu").getByRole("button", { name: "Websites & Web Applications" }).click();
  assert.equal((await page.locator(".projects-section .project-category").first().textContent()).trim(), "Websites & Web Applications");
  await page.locator("#projects .filter-chip").first().click();

  const navTargets = ["home", "about", "contact"];
  if (process.env.EXPECT_COMMERCIAL_PREVIEW === "true") navTargets.push("pricing");
  for (const id of navTargets) {
    const navLink = page.locator(`.desktop-nav a[href="/#${id}"]`);
    assert.equal(await navLink.count(), 1, `${id} navigation link should be present`);
    await navLink.click();
    await page.waitForFunction((targetId) => {
      const top = document.getElementById(targetId)?.getBoundingClientRect().top;
      return location.hash === `#${targetId}` && typeof top === "number" && top >= 60 && top <= 120;
    }, id);
  }

  for (const project of projects) {
    const cardLink = page.locator(`.projects-section .project-card-main[href="/projects/${project.slug}/"]`);
    assert.equal(await cardLink.count(), 1, `${project.name} should link to its own case study`);
  }

  for (const project of projects) {
    const projectResponse = await page.goto(`${baseURL}/projects/${project.slug}/`, { waitUntil: "domcontentloaded" });
    assert.equal(projectResponse?.status(), 200, `${project.name} case study should load`);
    assert.equal(await page.locator(".project-detail h1").innerText(), project.name);
    assert.equal(await page.locator(".project-case-content section").count(), 3, `${project.name} should include the case-study sections`);
    if (project.sourceVisibility !== "Public repository") {
      assert.equal(
        await page.locator(".project-detail .project-detail-links a[href^='https://github.com/']").count(),
        0,
        `${project.name} should not expose a private source repository`,
      );
    }
  }

  if (process.env.EXPECT_COMMERCIAL_PREVIEW === "true") {
    await page.goto(`${baseURL}/#services`, { waitUntil: "domcontentloaded" });
    await page.locator("#services").waitFor();
    await page.waitForFunction(() => {
      const section = document.querySelector("#services");
      const top = section?.getBoundingClientRect().top;
      return typeof top === "number" && top >= 60 && top <= 120;
    });
  }

  const notFoundResponse = await page.goto(`${baseURL}/projects/not-a-project/`, { waitUntil: "domcontentloaded" });
  assert.equal(notFoundResponse?.status(), 200);
  assert.match(await page.locator("h1").innerText(), /page isn't here/i);
  assert.equal(errors.length, 0, `browser errors: ${errors.join("; ")}`);

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const mobilePage = await mobile.newPage();
  const mobileErrors = [];
  mobilePage.on("pageerror", (error) => mobileErrors.push(error.message));
  await mobilePage.goto(baseURL, { waitUntil: "domcontentloaded" });
  await mobilePage.screenshot({ path: resolve(screenshots, "portfolio-after-mobile.png") });
  for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
    await mobilePage.setViewportSize({ width, height: 900 });
    assert.equal(
      await mobilePage.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      true,
      `layout should not overflow horizontally at ${width}px`,
    );
  }
  await mobilePage.setViewportSize({ width: 390, height: 844 });
  await mobilePage.locator("#projects").scrollIntoViewIfNeeded();
  await mobilePage.locator(".projects-section .project-card").first().waitFor();
  assert.equal(await mobilePage.locator(".projects-section .project-card").count(), 25, "mobile archive should render every project");
  const imageResults = await mobilePage.locator("img").evaluateAll((images) =>
    Promise.all(images.map(async (image) => {
      image.loading = "eager";
      try {
        await image.decode();
        return { src: image.currentSrc, loaded: image.naturalWidth > 0 };
      } catch {
        return { src: image.currentSrc, loaded: false };
      }
    })),
  );
  assert.ok(imageResults.every((image) => image.loaded), `broken project images: ${imageResults.filter((image) => !image.loaded).map((image) => image.src).join(", ")}`);
  const pageLinks = await mobilePage.locator("a[href]").evaluateAll((anchors) => anchors.map((anchor) => anchor.href));
  assert.ok(!pageLinks.some((href) => /example\.com/i.test(href)), "the page should not contain placeholder links");

  await mobilePage.getByRole("button", { name: "Open navigation menu" }).click();
  assert.equal(await mobilePage.locator("#mobile-navigation").isVisible(), true);
  const expectedMobileLinks = ["/#home", "/#projects", "/#about", "/#contact", "/resume.pdf"];
  if (process.env.EXPECT_COMMERCIAL_PREVIEW === "true") expectedMobileLinks.push("/#services", "/#pricing");
  const mobileHrefs = await mobilePage.locator("#mobile-navigation a").evaluateAll((anchors) => anchors.map((anchor) => new URL(anchor.href).pathname + new URL(anchor.href).hash));
  for (const href of expectedMobileLinks) {
    assert.ok(mobileHrefs.includes(href), `mobile navigation should include ${href}`);
  }
  await mobilePage.keyboard.press("Escape");
  await mobilePage.locator("#mobile-navigation").waitFor({ state: "detached" });
  await mobilePage.getByRole("button", { name: "Open navigation menu" }).click();
  await mobilePage.getByRole("link", { name: "Contact", exact: true }).click();
  await mobilePage.waitForFunction(() => {
    const top = document.querySelector("#contact")?.getBoundingClientRect().top;
    return location.hash === "#contact" && typeof top === "number" && top >= 60 && top <= 120;
  });
  await mobilePage.locator("#mobile-navigation").waitFor({ state: "detached" });

  await mobilePage.getByRole("button", { name: "Switch to light mode" }).click();
  assert.equal(await mobilePage.locator("html").getAttribute("data-theme"), "light");
  await mobilePage.getByRole("button", { name: "हिं" }).click();
  assert.equal(await mobilePage.locator("html").getAttribute("lang"), "hi");
  const sections = mobilePage.locator(".section-block");
  for (let index = 0; index < await sections.count(); index += 1) {
    await sections.nth(index).scrollIntoViewIfNeeded();
  }
  await mobilePage.evaluate(() => window.scrollTo(0, 0));
  const mobileAxe = await new AxeBuilder({ page: mobilePage }).analyze();
  if (mobileAxe.violations.length) {
    console.error(JSON.stringify(mobileAxe.violations.map((item) => ({
      id: item.id,
      nodes: item.nodes.map((node) => ({ target: node.target, summary: node.failureSummary })),
    })), null, 2));
  }
  assert.equal(mobileAxe.violations.length, 0, `mobile accessibility violations: ${mobileAxe.violations.map((item) => `${item.id}: ${item.help}`).join("; ")}`);
  assert.equal(mobileErrors.length, 0, `mobile browser errors: ${mobileErrors.join("; ")}`);

  const motionContext = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "no-preference",
  });
  const motionPage = await motionContext.newPage();
  const motionErrors = [];
  motionPage.on("pageerror", (error) => motionErrors.push(error.message));
  await motionPage.goto(baseURL, { waitUntil: "domcontentloaded" });
  await motionPage.locator(".hero-section.is-in-view").waitFor();
  assert.equal(await motionPage.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), false);
  assert.notEqual(
    await motionPage.locator(".hero-route").evaluate((element) => getComputedStyle(element).animationName),
    "none",
    "decorative SVG motion should be active when motion is allowed",
  );
  const runningHeroAnimations = await motionPage.locator(".hero-route").evaluate((element) =>
    element.getAnimations().some((animation) => animation.playState === "running"),
  );
  assert.equal(runningHeroAnimations, true, "hero orbit path should animate");
  await motionPage.getByRole("button", { name: "Pause decorative motion" }).click();
  assert.equal(await motionPage.locator(".hero-route").evaluate((element) => getComputedStyle(element).animationPlayState), "paused");
  await motionPage.getByRole("button", { name: "Resume decorative motion" }).click();
  await motionPage.locator("#projects").scrollIntoViewIfNeeded();
  await motionPage.waitForFunction(() => !document.querySelector(".hero-section")?.classList.contains("is-in-view"));
  assert.equal(
    await motionPage.locator(".hero-route").evaluate((element) => getComputedStyle(element).animationPlayState),
    "paused",
    "decorative hero animations should pause while off-screen",
  );
  await motionPage.locator(".projects-section .project-card").first().waitFor();
  const firstMotionCard = motionPage.locator(".projects-section .project-card").first();
  await firstMotionCard.hover({ position: { x: 40, y: 40 } });
  const hoveredCard = await firstMotionCard.evaluate((card) => ({
    transform: getComputedStyle(card).transform,
    imageTransform: getComputedStyle(card.querySelector(".project-visual img")).transform,
    arrowTransform: getComputedStyle(card.querySelector(".project-arrow svg")).transform,
  }));
  assert.notEqual(hoveredCard.transform, "none", "project card should tilt on desktop hover");
  assert.notEqual(hoveredCard.imageTransform, "none", "project screenshot should zoom on desktop hover");
  assert.notEqual(hoveredCard.arrowTransform, "none", "project arrow should slide on hover");
  await motionPage.locator("#skills").scrollIntoViewIfNeeded();
  await motionPage.locator(".skills-section .skill-group[data-motion-reveal='visible']").first().waitFor();
  await motionPage.getByRole("button", { name: "Work" }).click();
  assert.equal(await motionPage.locator("#work-mega-menu").getAttribute("aria-hidden"), "false");
  await motionPage.keyboard.press("Escape");
  assert.equal(await motionPage.locator("#work-mega-menu").getAttribute("aria-hidden"), "true");
  await motionPage.locator("#work-mega-menu").waitFor({ state: "detached" });
  assert.equal(motionErrors.length, 0, `motion browser errors: ${motionErrors.join("; ")}`);

  const motionMobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });
  const motionMobilePage = await motionMobileContext.newPage();
  await motionMobilePage.goto(baseURL, { waitUntil: "domcontentloaded" });
  await motionMobilePage.getByRole("button", { name: "Open navigation menu" }).click();
  assert.equal(await motionMobilePage.locator("#mobile-navigation").getAttribute("aria-hidden"), "false");
  assert.equal(await motionMobilePage.locator(".mobile-menu-toggle").getAttribute("aria-expanded"), "true");
  await motionMobilePage.getByRole("button", { name: "Pause decorative motion" }).click();
  assert.equal(await motionMobilePage.locator(".mobile-motion-toggle").getAttribute("aria-pressed"), "true");
  await motionMobilePage.getByRole("button", { name: "Resume decorative motion" }).click();
  await motionMobilePage.keyboard.press("Escape");
  await motionMobilePage.locator("#mobile-navigation").waitFor({ state: "detached" });
  await motionMobileContext.close();
  await motionContext.close();

  await desktop.close();
  await mobile.close();
  console.log("Browser QA passed: seven viewport widths, motion/reduced-motion, all project routes, navigation, images/links, theme/language, and desktop/mobile axe audits.");
} finally {
  await browser.close();
}
