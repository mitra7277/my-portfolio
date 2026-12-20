// Server contract only. Never import into the site. No provider or HTTP routes installed.
import { randomUUID } from "node:crypto";
import defaults from "./flags.json" with { type: "json" };
function check(value) {
  if (!value) throw Error("Payment request rejected");
}
export function paymentAdapter({ flags = defaults, db, provider, auth } = {}) {
  function enabled() {
    check(
      flags.clientAuthentication === true &&
        flags.livePayments === true &&
        flags.novaBazaarCheckout === true &&
        db &&
        provider &&
        auth,
    );
  }
  async function owned(request, record) {
    const user = await auth.verifySession(request);
    check(user?.role === "client" && user.id && user.id === record?.clientId);
  }
  return {
    async checkout(request, quoteId) {
      enabled();
      const order = await db.transaction(async (tx) => {
        const q = await tx.lockQuote(quoteId);
        await owned(request, q);
        check(
          q.status === "approved" &&
            Number.isSafeInteger(q.duePaise) &&
            q.duePaise > 0 &&
            q.currency === "INR" &&
            q.expiresAt > Date.now(),
        );
        const key = JSON.stringify([q.id, q.version, q.installment]);
        const row = await tx.insertOnce(key, {
          id: randomUUID(),
          invoiceId: randomUUID(),
          clientId: q.clientId,
          quoteId: q.id,
          amount: q.duePaise,
          currency: q.currency,
          status: "pending",
          refunded: 0,
        });
        check(
          row.status === "pending" &&
            row.amount === q.duePaise &&
            row.clientId === q.clientId,
        );
        return row;
      });
      const session = await provider.createSession(order, {
        idempotencyKey: order.id,
      });
      check(
        session.orderId === order.id &&
          provider.allowedCheckoutURL(session.url),
      );
      return { reference: order.id, checkout: session.url };
    },
    async status(request, id) {
      enabled();
      const row = await db.readOrder(id);
      await owned(request, row);
      return {
        status: row.status,
        invoice: row.invoiceId,
        refunded: row.refunded,
      };
    },
    async webhook(raw, headers) {
      enabled();
      // Provider must authenticate exact raw bytes and timestamp before parsing.
      const event = await provider.verifySignedEvent(raw, headers);
      check(event?.id && event.reference);
      const verified = await provider.fetchPayment(event);
      return db.transaction(async (tx) => {
        const o = await tx.lockOrder(event.reference);
        check(
          o &&
            verified.reference === o.id &&
            verified.currency === "INR" &&
            verified.amount === o.amount &&
            verified.merchant === provider.merchant &&
            provider.merchant,
        );
        if (await tx.seen(event.id)) return "duplicate";
        const { state, paymentId, refunded } = verified;
        if (o.status === "pending" && state === "cancelled")
          o.status = "cancelled";
        else if (state === "captured" && o.status === "pending") {
          check(paymentId);
          await tx.claimUniquePayment(paymentId);
          o.paymentId = paymentId;
          o.status = "paid";
          await tx.applyInvoiceCredit(o);
          await tx.enqueueReceipt(o);
        } else if (
          ["paid", "partial-refund"].includes(o.status) &&
          state === "refund" &&
          paymentId === o.paymentId
        ) {
          check(
            Number.isSafeInteger(refunded) &&
              refunded > o.refunded &&
              refunded <= o.amount,
          );
          await tx.reverseCredit(o, refunded - o.refunded);
          o.refunded = refunded;
          o.status = refunded === o.amount ? "refunded" : "partial-refund";
        } else
          check(
            state === "captured" &&
              o.status === "paid" &&
              paymentId === o.paymentId,
          );
        await tx.saveAndRecordEvent(o, event.id);
        return o.status;
      });
    },
  };
}
