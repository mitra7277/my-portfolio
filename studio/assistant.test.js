import test from "node:test";
import assert from "node:assert/strict";
import { respond, assistantConfig } from "./assistant.js";
import { catalog } from "./data.js";
test("Every original service has an exact assistant match", () => {
  for (const x of catalog) assert.equal(respond(x.name).items[0].name, x.name);
});
test("Multilingual, fuzzy, follow-up and fallback rules", () => {
  assert.equal(respond("वेबसाइट चाहिए").items[0].group, 0);
  assert.equal(respond("mujhe kirana dukaan ke liye stock chahiye").j, 1);
  const first = respond("salon websiet");
  assert(first.items.some((x) => x.name.includes("Website")));
  assert.deepEqual(respond("Pricing", first).ids, first.ids);
  assert.equal(respond("kitna", first).j, 0);
  assert.equal(respond("डेमो", first).tool, "/industries/salon-parlour");
  assert(respond("zzzzzzzz").unknown);
  assert.equal(assistantConfig.aiResponses, false);
});

import { discover } from "./assistant.js";
for (const q of [
  "stock",
  "inventory",
  "kirana",
  "inventory management for a grocery shop",
  "kirana dukaan ke liye stock management chahiye",
  "किराने की दुकान में सामान का हिसाब रखना है",
  "किराना स्टॉक प्रबंधन",
  "इन्वेंट्री",
  "stcok",
  "inventroy",
]) {
  test(q, () => {
    const a = respond(q);
    assert.equal(a.tool, "/industries/kirana-retail");
    assert.equal(discover(q).links[0].path, a.tool);
    assert.equal(a.items[0].id, "02-09");
    assert(!a.items.some((x) => /marketing|campaign/i.test(x.name)));
  });
}
for (const [q, j, id] of [
  ["gym membership renewal", 3, "01-10"],
  ["कोचिंग की फीस का हिसाब", 2, "01-06"],
  ["salon appointment booking", 0, "01-09"],
  ["real estate property website", 8, "01-08"],
  ["clinic booking chahiye", 4, "01-09"],
]) {
  test(q, () => {
    assert.equal(respond(q).j, j);
    assert.equal(respond(q).items[0].id, id);
  });
}
test("product typo and generic fallback", () => {
  assert.equal(respond("novabazar").links[0].name, "NovaBazaar");
  assert(respond("management please").unknown);
});
