import type { TrackedOrderStatus } from "@/types/order";

/**
 * The API only accepts a dispute while the order is paid, shipped or delivered
 * (and inside the dispute window, which the API checks).
 */
export const DISPUTABLE_STATUSES: TrackedOrderStatus[] = [
  "paid",
  "shipped",
  "delivered",
];

// ASSUMED values: the API takes a free "reason" string. Adjust to match your backend.
export const DISPUTE_REASONS = [
  { value: "not_received", label: "I haven't received my order" },
  { value: "damaged", label: "The item arrived damaged" },
  { value: "not_as_described", label: "The item is not as described" },
  { value: "wrong_item", label: "I received the wrong item" },
  { value: "other", label: "Something else" },
] as const;
