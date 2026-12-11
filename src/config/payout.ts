import type { PayoutStatus } from "@/types/payout";

export const PAYOUT_STATUS_LABEL: Record<PayoutStatus, string> = {
  pending: "Processing",
  paid: "Paid out",
  failed: "Failed",
};

export const PAYOUT_STATUS_TONE: Record<PayoutStatus, string> = {
  pending: "bg-pale-sage text-deep-teal",
  paid: "bg-soft-mint/30 text-deep-teal",
  failed: "bg-error-soft text-error",
};

// The `status` values the list endpoint accepts. CONFIRM in Swagger.
export const PAYOUT_FILTERS: { label: string; value: string | undefined }[] = [
  { label: "All", value: undefined },
  { label: "Processing", value: "pending" },
  { label: "Paid out", value: "successful" },
  { label: "Failed", value: "failed" },
];
