import type {
  DisputeOutcome,
  DisputeReason,
  DisputeStatus,
} from "@/types/dispute";
import type { TrackedOrderStatus } from "@/types/order";

export const DISPUTABLE_STATUSES: TrackedOrderStatus[] = [
  "paid",
  "shipped",
  "delivered",
];

export const DISPUTE_REASONS = [
  { value: "not_received", label: "I haven't received my order" },
  { value: "damaged", label: "The item arrived damaged" },
  { value: "not_as_described", label: "The item is not as described" },
  { value: "wrong_item", label: "I received the wrong item" },
] as const;

export const STATUS_LABEL: Record<DisputeStatus, string> = {
  awaiting_vendor: "Needs your reply",
  under_review: "Under review",
  resolved: "Resolved",
};

export const REASON_LABEL: Record<DisputeReason, string> = {
  not_received: "Item not received",
  wrong_item: "Wrong item",
  damaged: "Item damaged",
  not_as_described: "Not as described",
};

export const OUTCOME_LABEL: Record<DisputeOutcome, string> = {
  release: "Payout released to you",
  refund: "Refunded to the buyer",
  split: "Split between you and the buyer",
};
