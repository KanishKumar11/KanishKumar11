---
title: How to make sure a Razorpay payment only books once
description: Browser callbacks fail, webhooks repeat and banks confirm late. How to settle a Razorpay payment so nobody pays without a booking or gets booked twice.
date: 2026-12-29
product: Mending Mind
---

**Short answer:** send every payment signal through one function that is safe to run twice. Have it ask Razorpay whether the order is paid, let a unique index in the database stop a second booking, and mark the order as settled last. Then run a scheduled job that finds anything the other signals missed.

I led the engineering of Mending Mind, an online mental health clinic where people pay for therapy sessions. Someone who pays and doesn't get their session isn't a small bug there. We settle every payment in one place, and a nightly job checks for anything that slipped through. Here's how to build that, and why each part exists.

## Why one confirmation isn't enough

After someone pays, your server can hear about it in three ways. Each one fails differently.

- **The browser.** Razorpay Checkout returns a payment ID and a signature. It's fast, but the person can close the tab or lose signal before your server gets it.
- **The webhook.** Razorpay calls your server directly. It doesn't depend on the browser, but it can arrive late, more than once or out of order.
- **A sweep.** Your own job looks for checkouts that never finished. It's slow, but it doesn't rely on anyone calling you.

You need all three. The mistake is giving each one its own code to create the booking. When the browser and the webhook arrive in the same second, both check for a booking, both find none, and both create one.

## What Razorpay does and doesn't promise

These details from [Razorpay's webhook guide](https://razorpay.com/docs/webhooks/best-practices/) shape the design:

- The same event can be delivered more than once. Razorpay calls this at-least-once delivery.
- If your server doesn't reply successfully within 5 seconds, the event is sent again. Retries go on for 24 hours, and then the webhook is disabled.
- Events may arrive out of order, so you can't assume `payment.authorized` comes before `payment.captured`.

Banks can be late too. If Razorpay doesn't hear back straight away, it [keeps checking for 3 days](https://razorpay.com/docs/payments/payments/capture-settings/). A payment that looks failed today can succeed tomorrow.

## One function that settles an order

The browser route, the webhook and the sweep all call the same function. They pass an order ID and nothing else. The function finds out for itself whether the order was paid.

This is a simplified example using Node.js, MongoDB and BullMQ, not the clinic's production code.

```js
// bookings has a unique index on orderId
export async function settle(orderId) {
  const order = await orders.findOne({ orderId });
  if (!order) throw new Error(`Unknown order: ${orderId}`);
  if (order.settledAt) return "settled";

  // Ask Razorpay. Don't trust what the caller believes.
  const { items } = await razorpay.orders.fetchPayments(orderId);
  const payment = items.find((p) => p.status === "captured");
  if (!payment) return "waiting";

  // Creates the booking once. Running it again changes nothing.
  await bookings.updateOne(
    { orderId },
    {
      $setOnInsert: {
        clientId: order.clientId,
        slotId: order.slotId,
        paymentId: payment.id,
        createdAt: new Date(),
      },
    },
    { upsert: true }
  );

  // The same job ID stops a second confirmation being queued
  await queue.add("confirm", { orderId }, { jobId: `confirm-${orderId}` });

  // Last, so a crash above means the whole thing runs again
  await orders.updateOne({ orderId }, { $set: { settledAt: new Date() } });
  return "settled";
}
```

Three things make this safe.

**The database decides, not the code.** Checking for a booking and then creating one leaves a gap between the two steps. A unique index on `orderId` has no gap: if two calls race, only one booking can exist.

**The order is marked as settled last.** If the server crashes after creating the booking, `settledAt` is still empty. The next signal runs the function again, skips what's already there and finishes the rest. If you mark it first, the same crash leaves someone who paid with no booking, and nothing left to notice.

**The confirmation can repeat safely.** BullMQ ignores a job whose ID is already in the queue, but it forgets jobs once they're removed. The worker should also check whether the confirmation was sent before it sends another.

## Keep the webhook handler small

Five seconds isn't long if you're also calling an API and creating a calendar link. So the handler checks the signature, queues the work and replies.

```js
app.post(
  "/webhooks/razorpay",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    const body = req.body.toString();
    const signature = req.get("x-razorpay-signature");
    if (!signature || !validateWebhookSignature(body, signature, WEBHOOK_SECRET)) {
      return res.sendStatus(400);
    }

    const orderId = JSON.parse(body).payload.payment?.entity.order_id;
    if (orderId) await queue.add("settle", { orderId });
    res.sendStatus(200);
  }
);
```

The signature is calculated from the exact bytes Razorpay sent, so read the raw body before any JSON parser touches it. If the queue is down, the handler must return an error instead of a 200, because that's what makes Razorpay try again. Express 5 does this for you when an async handler throws. Express 4 doesn't, so catch the error yourself.

Razorpay also sends an `x-razorpay-event-id` header, which is useful for skipping repeats. It isn't enough alone: the browser and the sweep don't have an event ID, and `payment.captured` and `order.paid` are different events about the same money.

## Sweep up what everyone missed

Every few minutes, look for orders that are more than 15 minutes old and not settled, and call `settle` on each one. If the person paid and closed the tab, this finishes their booking. If they never paid, nothing happens.

Keep checking an order for longer than 3 days, so late bank confirmations are covered.

Then, once a night, compare the money with the bookings. List the captured payments from Razorpay and look for any without a booking. This finds the problems the sweep can't, because it starts from Razorpay's records instead of yours. On most nights it should find nothing. When it does find something, tell a person as well as fixing it, because something upstream is broken.

## Cases that are easy to miss

- **Two people pay for the same slot.** An index on `orderId` won't stop this. Hold the slot when checkout starts, and add a second unique index on the slot. If a payment arrives after the hold runs out and the slot is gone, creating the booking fails. Catch that and offer another time or a refund.
- **The price comes from the browser.** Create the order on the server, from the server's own price. Then nobody can change the amount before paying.
- **The screen says "failed" too early.** If `settle` returns "waiting", tell the person you're confirming the payment. If you say it failed, they may pay again.

## How to test it

Don't only test a payment that works. Try these:

1. Call `settle` ten times at once for the same paid order. You should get one booking and one confirmation.
2. Stop the process straight after the booking is created, then run it again. The order should finish settling.
3. Pay and close the tab before the page returns. The webhook should finish the booking.
4. Turn the webhook off and do the same. The sweep should finish it.

If all four pass, the order in which signals arrive stops mattering. That's the goal: nobody pays without getting their session, and nobody gets booked twice.
