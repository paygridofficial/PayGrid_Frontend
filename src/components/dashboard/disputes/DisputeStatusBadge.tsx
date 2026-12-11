import { STATUS_LABEL } from "@/config/dispute";
import type { DisputeStatus } from "@/types/dispute";

const TONE: Record<DisputeStatus, string> = {
  awaiting_vendor: "bg-warning-soft text-warning",
  under_review: "bg-pale-sage text-deep-teal",
  resolved: "bg-soft-mint/30 text-deep-teal",
};

export default function DisputeStatusBadge({
  status,
}: {
  status: DisputeStatus;
}) {
  const label = STATUS_LABEL[status] ?? "Unknown";
  const tone = TONE[status] ?? "bg-charcoal/8 text-charcoal";
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}
    >
      {label}
    </span>
  );
}
