import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { projects } from "../src/data/projects.js";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const outputDirectory = resolve(root, "public", "project-shots");
const chromePath = process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const slugs = [
  "sa-hub-service",
  "cloud-sprint",
  "prism-pop",
  "neon-drift",
];
const browser = await chromium.launch({ headless: true, executablePath: chromePath });

await mkdir(outputDirectory, { recursive: true });

try {
  for (const slug of slugs) {
    const project = projects.find((item) => item.slug === slug);
    assert.ok(project?.liveUrl, `No verified public live URL is available for ${slug}.`);

    const page = await browser.newPage({
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    const response = await page.goto(project.liveUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
    assert.ok(response && response.status() < 400, `${slug} returned HTTP ${response?.status() ?? "no response"}.`);
    await page.locator("body").waitFor({ state: "visible" });
    if (["sky-ball", "cloud-sprint", "prism-pop", "neon-drift"].includes(slug)) {
      const rejectOptional = page.getByRole("button", { name: "Reject Optional" });
      if (await rejectOptional.count()) await rejectOptional.click();
      const skipTutorial = page.getByRole("button", { name: "Skip tutorial" });
      if (await skipTutorial.count()) await skipTutorial.click();
    }
    await page.waitForTimeout(1200);
    const visibleText = (await page.locator("body").innerText()).trim();
    assert.ok(visibleText.length > 40, `${slug} did not render meaningful page content.`);
    const output = resolve(outputDirectory, `${slug}.jpg`);
    await page.screenshot({ path: output, type: "jpeg", quality: 80, fullPage: false, animations: "disabled" });
    console.log(`Captured ${slug} public page screenshot.`);
    await page.close();
  }
} finally {
  await browser.close();
}
