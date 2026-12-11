import type { TrackedOrderStatus } from "@/types/order";

export const DELIVERY_CODE_LENGTH = 6;

/**
 * The API only confirms delivery for orders that are paid, shipped or delivered.
 * Released, disputed and refunded orders are refused.
 */
export const CONFIRMABLE_STATUSES: TrackedOrderStatus[] = [
  "paid",
  "shipped",
  "delivered",
];
