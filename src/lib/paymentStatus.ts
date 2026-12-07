// What the page understands. Anything the backend sends that is not recognised
// becomes "unknown", which is never treated as paid.
export type UiPaymentStatus = "paid" | "pending" | "failed" | "unknown";

// PLACEHOLDER VALUES: replace with the statuses the backend really sends.
const PAID = ["success", "successful", "paid", "completed"];
const PENDING = ["pending", "processing"];
const FAILED = ["failed", "declined", "cancelled", "abandoned", "expired"];

export function toUiStatus(raw: string): UiPaymentStatus {
  const value = raw.trim().toLowerCase();
  if (PAID.includes(value)) return "paid";
  if (PENDING.includes(value)) return "pending";
  if (FAILED.includes(value)) return "failed";
  return "unknown";
}
