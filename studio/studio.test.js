import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import {
  catalog,
  categories,
  whatsapp,
  recommend,
  industries,
} from "./data.js";
import { pay, initial, balance } from "./demo.js";
import { paymentAdapter } from "../server/adapter.js";
const flags = JSON.parse(
  readFileSync(new URL("../server/flags.json", import.meta.url)),
);
test("Guide count, mapping, stable identifiers, quote-only availability", () => {
  assert.equal(catalog.length, 599);
  assert.equal(categories.length, 49);
  for (const key of ["slug", "id"])
    assert.equal(new Set(catalog.map((x) => x[key])).size, 599);
  for (const c of categories) {
    assert(c.group >= 0);
    assert.deepEqual(
      catalog.filter((x) => x.num === c.num).map((x) => x.name),
      c.names,
    );
  }
  for (const x of catalog) {
    assert.match(x.slug, /^[a-z0-9-]+$/);
    assert.equal(x.pricing, "Request a quote");
    assert(x.related.length);
  }
});
test("WhatsApp contact is validated and text encoded once", () => {
  assert.equal(whatsapp("", "test"), null);
  let text = "₹ / A+B & C\nअनुमान";
  assert.equal(
    new URL(whatsapp("917808279271", text)).searchParams.get("text"),
    text,
  );
});
test("Recommendations are deterministic and based on selected features", () => {
  for (const i of industries) {
    const a = [i, "Launch a website", ["Bookings"], "Flexible", "Flexible"];
    assert.deepEqual(recommend(a), recommend(a));
    assert(recommend(a).some((x) => /booking website/i.test(x.name)));
  }
});
test("Local settlement rejects stale, duplicate, excess and unknown actions", () => {
  let d = pay(initial, "INV-1024", "Milestone", 24000, "123", "today");
  assert.equal(balance(d.invoices[0]), 12000);
  for (let [kind, expected, id] of [
    ["Full", 24000, "456"],
    ["Full", 36000, "123"],
    ["Advance", 36000, "abc"],
    ["bad", 36000, "cde"],
  ])
    assert.equal(pay(d, "INV-1024", kind, expected, id, ""), d);
  d = pay(d, "INV-1024", "Full", 36000, "456", "today");
  assert.equal(pay(d, "INV-1024", "Full", 48000, "789", "today"), d);
  assert.equal(initial.invoices[0].paid, 24000);
});
test("All production options closed, no provider installed", async () => {
  assert.equal(Object.keys(flags).length, 7);
  assert(Object.values(flags).every((x) => x === false));
  for (const f of Object.values(paymentAdapter())) await assert.rejects(f());
});
function fixture() {
  const orders = new Map(),
    seen = new Set(),
    receipts = [],
    credits = [],
    q = {
      id: "q1",
      version: 1,
      installment: 1,
      clientId: "owner",
      duePaise: 50000,
      currency: "INR",
      expiresAt: Date.now() + 10000,
      status: "approved",
    };
  const tx = {
    lockQuote: () => q,
    insertOnce: (k, o) => {
      if (!orders.has(k)) orders.set(k, o);
      return orders.get(k);
    },
    lockOrder: () => [...orders.values()][0],
    seen: (id) => seen.has(id),
    claimUniquePayment: (id) => assert.equal(id, "p1"),
    applyInvoiceCredit: (o) => credits.push(o.amount),
    reverseCredit: (o, n) => credits.push(-n),
    enqueueReceipt: (o) => receipts.push(o.invoiceId),
    saveAndRecordEvent: (o, id) => seen.add(id),
  };
  const provider = {
    merchant: "test",
    allowedCheckoutURL: (url) => url === "sandbox",
    createSession: (o) => ({ orderId: o.id, url: "sandbox" }),
    verifySignedEvent: (e, h) => {
      if (h !== "verified") throw Error();
      return e;
    },
    fetchPayment: (e) => e,
  };
  const adapter = paymentAdapter({
    flags: {
      clientAuthentication: true,
      livePayments: true,
      novaBazaarCheckout: true,
    },
    auth: { verifySession: (req) => ({ role: "client", id: req.user }) },
    db: { transaction: (f) => f(tx), readOrder: tx.lockOrder },
    provider,
  });
  return { adapter, q, credits, receipts };
}
test("Mock provider checks ownership, quote state, amount, replay, refunds and cancellation", async () => {
  const { adapter: a, q, credits, receipts } = fixture(),
    req = { user: "owner", amount: 0, status: "paid" };
  await assert.rejects(a.checkout({ user: "wrong" }, "q1"));
  q.status = "draft";
  await assert.rejects(a.checkout(req, "q1"));
  q.status = "approved";
  const { reference } = await a.checkout(req, "q1");
  assert.equal((await a.checkout(req, "q1")).reference, reference);
  await assert.rejects(a.status({ user: "wrong" }, reference));
  const e = {
    reference,
    id: "e1",
    currency: "INR",
    merchant: "test",
    amount: 50000,
    state: "captured",
    paymentId: "p1",
  };
  await assert.rejects(a.webhook(e, "invalid"));
  for (let patch of [
    { amount: 1 },
    { currency: "USD" },
    { merchant: "other" },
    { reference: "other" },
  ])
    await assert.rejects(a.webhook({ ...e, ...patch }, "verified"));
  assert.equal(await a.webhook(e, "verified"), "paid");
  assert.equal(await a.webhook(e, "verified"), "duplicate");
  assert.equal(receipts.length, 1);
  for (const [n, s] of [
    [10000, "partial-refund"],
    [50000, "refunded"],
  ])
    assert.equal(
      await a.webhook(
        { ...e, id: "refund" + n, state: "refund", refunded: n },
        "verified",
      ),
      s,
    );
  assert.deepEqual(credits, [50000, -10000, -40000]);
  const { adapter: b } = fixture();
  assert.equal(
    await b.webhook(
      {
        ...e,
        reference: (await b.checkout(req, "q1")).reference,
        state: "cancelled",
      },
      "verified",
    ),
    "cancelled",
  );
});
