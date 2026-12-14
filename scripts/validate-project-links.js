import { projects } from "../src/data/projects.js";

const links = [...new Set(projects.flatMap((project) =>
  [project.liveUrl, project.storeUrl, project.githubUrl].filter(Boolean),
))];
const results = await Promise.all(links.map(async (url) => {
  try {
    let response = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    if (response.status === 403 || response.status === 405) {
      response = await fetch(url, {
        method: "GET",
        headers: { Range: "bytes=0-0" },
        redirect: "follow",
        signal: AbortSignal.timeout(15000),
      });
    }
    return { url, status: response.status, finalUrl: response.url };
  } catch (error) {
    return { url, status: "ERROR", error: error.message };
  }
}));

for (const result of results) {
  const status = String(result.status);
  console.log(`${status.padEnd(5)} ${result.url}${result.finalUrl && result.finalUrl !== result.url ? ` → ${result.finalUrl}` : ""}${result.error ? ` (${result.error})` : ""}`);
}

const failures = results.filter((result) => !Number.isInteger(result.status) || result.status >= 400);
console.log(`Checked ${results.length} unique external URLs; ${failures.length} returned an error status.`);
if (failures.length) process.exitCode = 1;
