import type { DisputeOutcome, DisputeStatus } from "@/types/adminDispute";

export const DISPUTE_STATUS_LABEL: Record<DisputeStatus, string> = {
  awaiting_vendor: "Awaiting vendor",
  under_review: "Under review",
  resolved: "Resolved",
};

// Full class strings so Tailwind can see them.
export const DISPUTE_STATUS_CLASS: Record<DisputeStatus, string> = {
  awaiting_vendor: "bg-warning-soft text-warning border-warning/25",
  under_review: "bg-pale-sage text-ocean-teal border-soft-mint/60",
  resolved: "bg-success-soft text-success border-success/25",
};

export const DISPUTE_STATUS_OPTIONS: Array<{
  value: DisputeStatus | "all";
  label: string;
}> = [
  { value: "all", label: "All statuses" },
  { value: "awaiting_vendor", label: "Awaiting vendor" },
  { value: "under_review", label: "Under review" },
  { value: "resolved", label: "Resolved" },
];

export const DISPUTE_SORT_OPTIONS = [
  { value: "createdAt", label: "Date raised" },
  { value: "updatedAt", label: "Last updated" },
  { value: "status", label: "Status" },
  { value: "respondBy", label: "Respond by" },
] as const;

export const OUTCOME_OPTIONS: Array<{
  value: DisputeOutcome;
  label: string;
  description: string;
}> = [
  {
    value: "release",
    label: "Release to vendor",
    description: "The vendor wins. The order becomes released.",
  },
  {
    value: "refund",
    label: "Refund the buyer",
    description:
      "The buyer wins. The order becomes refunded and the full amount goes back to the buyer.",
  },
  {
    value: "split",
    label: "Split the payment",
    description:
      "The order is released with a partial refund to the buyer. You choose the refund amount.",
  },
];

export const OUTCOME_LABEL: Record<DisputeOutcome, string> = {
  release: "Released to vendor",
  refund: "Refunded to buyer",
  split: "Split payment",
};

const REASON_LABEL: Record<string, string> = {
  not_received: "Not received",
  damaged: "Damaged",
  not_as_described: "Not as described",
  wrong_item: "Wrong item",
  other: "Other",
};

const EVENT_LABEL: Record<string, string> = {
  raised: "Dispute raised",
  vendor_responded: "Vendor responded",
  under_review: "Moved to review",
  resolved: "Dispute resolved",
};

export function prettify(value: string): string {
  const text = value.trim().replace(/[_-]+/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export const reasonLabel = (reason: string) =>
  REASON_LABEL[reason] ?? prettify(reason);

export const eventLabel = (type: string) =>
  EVENT_LABEL[type] ?? prettify(type);
