import assert from "node:assert/strict";
import test from "node:test";
import { estimateProject } from "./estimate.js";

test("returns the base business range at its baseline page count", () => {
  assert.deepEqual(
    estimateProject({ projectType: "business", pages: 5, complexity: "simple", features: {} }),
    { customQuote: false, low: 8999, high: 11499, maintenanceQuotedSeparately: false },
  );
});

test("adds page, complexity, and selected feature ranges", () => {
  assert.deepEqual(
    estimateProject({
      projectType: "starter",
      pages: 2,
      complexity: "custom",
      features: { booking: true },
    }),
    { customQuote: false, low: 9499, high: 15299, maintenanceQuotedSeparately: false },
  );
});

test("keeps maintenance separate and requests a custom quote for unknown project types", () => {
  const estimate = estimateProject({
    projectType: "premium",
    pages: 5,
    complexity: "simple",
    features: { maintenance: true },
  });
  assert.equal(estimate.maintenanceQuotedSeparately, true);
  assert.equal(estimate.low, 14999);
  assert.deepEqual(
    estimateProject({ projectType: "unknown", pages: 1, features: {} }),
    { customQuote: true, low: null, high: null, maintenanceQuotedSeparately: true },
  );
});
