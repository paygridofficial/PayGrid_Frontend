import type { TrackedOrderApiResponse } from "@/types/order";

// /transactions/verify has no tracking ID in its body, so the mock remembers
// the one sent to /transactions/track.
let lastTrackingId = "PG-BDQ38P";
export const rememberTrackingId = (id: string) => {
  lastTrackingId = id;
};

// If the tracking ID ends in a DIGIT, it picks the state:
// 0-1 paid, 2-3 shipped, 4-5 delivered, 6-7 released, 8 refunded, 9 disputed.
// Anything else (like PG-BDQ38P) is a paid order.
export function mockTrackedOrder(): TrackedOrderApiResponse {
  const digit = Number(lastTrackingId.slice(-1));
  const paidAt = "2026-12-03T09:45:00Z";

  const data: TrackedOrderApiResponse["data"] = {
    reference: `PG-${lastTrackingId.slice(-4)}`,
    trackingId: lastTrackingId,
    item: {
      name: "Leather Laptop Bag",
      description: "Mock order for development",
      quantity: 1,
      unit_price: 85500,
    },
    amount: 85500,
    currency: "NGN",
    client_name: "Okwoli Godwin",
    client_email: "okwolig60@gmail.com",
    client_phone: "+2348022174775",
    delivery_code: "086141",
    transactionStatus: "paid",
    createdAt: "2026-12-03T09:44:00Z",
    paidAt,
    updatedAt: paidAt,
  };

  if (digit >= 2 && digit <= 7) {
    data.transactionStatus =
      digit <= 3 ? "shipped" : digit <= 5 ? "delivered" : "released";
    data.shippedAt = "2026-12-04T09:00:00Z";
    if (digit >= 4) data.deliveredAt = "2026-12-05T10:30:00Z";
    if (digit >= 6) data.releasedAt = "2026-12-06T08:00:00Z";
  } else if (digit === 8 || digit === 9) {
    data.disputedAt = "2026-12-05T11:52:00Z";
    data.dispute = {
      reference: "DP-0412",
      reason: "not_received",
      status: digit === 9 ? "under_review" : "resolved",
    };
    data.transactionStatus = digit === 9 ? "disputed" : "refunded";
    if (digit === 8) data.refundedAt = "2026-12-07T14:10:00Z";
  }

  return { status: true, message: "Order found.", data };
}