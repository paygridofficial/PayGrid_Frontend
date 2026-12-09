import type { TrackedOrderStatus, TrackingEventType } from "@/types/order";

export const TRACKING_EVENT_LABEL: Record<TrackingEventType, string> = {
  payment_verified: "Payment Verified",
  payment_held: "Payment Held",
  shipped: "Order Shipped",
  delivered: "Order Delivered",
  payment_released: "Payment Released",
  dispute_submitted: "Dispute Submitted",
  dispute_resolved: "Dispute Resolved",
  refunded: "Refund Issued",
};

export type BannerTone = "pending" | "progress" | "success" | "neutral";

// Only the "disputed" wording comes from the design. The others are drafts.
export const TRACKING_BANNER: Record<
  TrackedOrderStatus,
  { tone: BannerTone; label: string; title: string; description: string }
> = {
  held: {
    tone: "progress",
    label: "In progress",
    title: "Your payment is safe with PayGrid",
    description:
      "We're holding your payment while the vendor prepares your order.",
  },
  shipped: {
    tone: "progress",
    label: "Shipped",
    title: "Your order is on its way",
    description: "The vendor has marked your order as shipped.",
  },
  delivered: {
    tone: "progress",
    label: "Delivered",
    title: "Your order has been delivered",
    description: "The vendor has marked your order as delivered.",
  },
  released: {
    tone: "success",
    label: "Completed",
    title: "This order is complete",
    description: "Your payment has been released to the vendor.",
  },
  disputed: {
    tone: "pending",
    label: "Pending",
    title: "We are reviewing your dispute",
    description:
      "The vendor's payout is blocked while PayGrid's team reviews your order.",
  },
  refunded: {
    tone: "neutral",
    label: "Refunded",
    title: "Your refund has been issued",
    description: "The amount has been returned to you.",
  },
};