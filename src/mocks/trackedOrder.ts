import type { TrackedOrderApiResponse } from "@/types/order";

// /transactions/verify has no tracking ID in its body, so the mock remembers
// the one sent to /transactions/track.
let lastTrackingId = "TRK-10002519";
export const rememberTrackingId = (id: string) => {
  lastTrackingId = id;
};

// The LAST DIGIT of the tracking ID picks the state:
// 0-1 held, 2-3 shipped, 4-5 delivered, 6-7 released, 8 refunded, 9 disputed.
// TRK-10002519 shows the disputed design.
export function mockTrackedOrder(): TrackedOrderApiResponse {
  const digit = Number(lastTrackingId.slice(-1));
  const t0 = "2026-12-03T09:45:00Z";
  const events = [
    { type: "payment_verified", occurredAt: t0 },
    { type: "payment_held", occurredAt: t0 },
  ];
  let status = "held";
  let dispute: TrackedOrderApiResponse["data"]["dispute"];

  if (digit >= 2 && digit <= 7) {
    status = digit <= 3 ? "shipped" : digit <= 5 ? "delivered" : "released";
    events.push({ type: "shipped", occurredAt: "2026-12-04T09:00:00Z" });
    if (digit >= 4)
      events.push({ type: "delivered", occurredAt: "2026-12-05T10:30:00Z" });
    if (digit >= 6)
      events.push({
        type: "payment_released",
        occurredAt: "2026-12-06T08:00:00Z",
      });
  } else if (digit === 8 || digit === 9) {
    events.push({
      type: "dispute_submitted",
      occurredAt: "2026-12-05T11:52:00Z",
    });
    dispute = {
      reference: "DP-0412",
      reason: "Item not delivered",
      status: digit === 9 ? "under_review" : "resolved",
    };
    status = digit === 9 ? "disputed" : "refunded";
    if (digit === 8)
      events.push({ type: "refunded", occurredAt: "2026-12-07T14:10:00Z" });
  }

  return {
    status: true,
    message: "Order found.",
    data: {
      reference: `PG-${lastTrackingId.slice(-4)}`,
      itemName: "Leather Laptop Bag",
      vendorName: "House Of Lucera",
      amount: 85500,
      transactionDate: t0,
      status,
      events,
      dispute,
    },
  };
}