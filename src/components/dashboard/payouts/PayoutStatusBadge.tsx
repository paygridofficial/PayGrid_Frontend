import { PAYOUT_STATUS_LABEL, PAYOUT_STATUS_TONE } from "@/config/payout";
import type { PayoutStatus } from "@/types/payout";

export default function PayoutStatusBadge({
  status,
}: {
  status: PayoutStatus;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        PAYOUT_STATUS_TONE[status] ?? "bg-charcoal/8 text-charcoal"
      }`}
    >
      {PAYOUT_STATUS_LABEL[status] ?? "Processing"}
    </span>
  );
}
