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
