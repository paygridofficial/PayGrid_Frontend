import {
  DISPUTE_STATUS_CLASS,
  DISPUTE_STATUS_LABEL,
  prettify,
} from "@/config/adminDispute";
import type { DisputeStatus } from "@/types/adminDispute";

export default function DisputeStatusBadge({ status }: { status: DisputeStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap ${
        DISPUTE_STATUS_CLASS[status] ?? DISPUTE_STATUS_CLASS.under_review
      }`}
    >
      {DISPUTE_STATUS_LABEL[status] ?? prettify(String(status))}
    </span>
  );
}
