import assert from "node:assert/strict";
import test from "node:test";
import { projects } from "./projects.js";

test("keeps all seven original projects in the portfolio inventory", () => {
  const originalNames = [
    "EduTrack",
    "Agri-Rent",
    "TourGuidePro",
    "Loan Approval Prediction System",
    "Customer Churn Prediction",
    "AgriLink",
    "Student Performance Prediction",
  ];
  for (const name of originalNames) {
    assert.ok(projects.some((project) => project.name === name), `missing original project: ${name}`);
  }
});

test("project records have unique slugs and no example-domain links", () => {
  const slugs = projects.map((project) => project.slug);
  assert.equal(new Set(slugs).size, slugs.length, "each project should have a unique route slug");

  for (const project of projects) {
    for (const url of [project.liveUrl, project.storeUrl, project.githubUrl].filter(Boolean)) {
      assert.equal(new URL(url).protocol, "https:", `${project.name} links should use HTTPS`);
      assert.ok(!/example\.com/i.test(url), `${project.name} contains a placeholder link`);
    }
  }
});

test("projects marked for privacy review do not expose their source repositories", () => {
  const privacyPending = projects.filter((project) => project.sourceVisibility.includes("pending privacy review"));
  assert.ok(privacyPending.length > 0);
  for (const project of privacyPending) {
    assert.equal(project.githubUrl, null, `${project.name} should not link unreviewed data files`);
    assert.equal(project.screenshots.length, 0, `${project.name} should not publish unreviewed screenshots`);
  }
});
