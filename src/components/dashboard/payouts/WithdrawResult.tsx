"use client";

import Button from "@/components/ui/Button";
import { formatNaira } from "@/lib/format";
import { useVerifyUntilSettled } from "@/lib/useVerifyUntilSettled";
import { useGetPayoutQuery } from "@/store/api/payoutsApi";
import type { Payout } from "@/types/payout";
import PayoutStatusBadge from "./PayoutStatusBadge";

// The last step of a withdrawal. It starts from the payout the backend just
// created and then follows the live payout, so it moves from "processing" to
// "paid out" or "failed" without the vendor doing anything.
export default function WithdrawResult({
  payout,
  onDone,
}: {
  payout: Payout;
  onDone: () => void;
}) {
  const { data } = useGetPayoutQuery(payout.id);
  const live = data ?? payout;

  useVerifyUntilSettled(payout.reference, live.status === "pending");

  const copy = {
    pending: {
      title: "Withdrawal requested",
      text: "Your payout is being processed. This updates by itself, and you can also follow it on the Payouts page.",
    },
    paid: {
      title: "Payout successful",
      text: "Your payout has been sent to your bank account.",
    },
    failed: {
      title: "Payout failed",
      text: "The full amount has been returned to your balance.",
    },
  }[live.status];

  return (
    <div role="status" className="space-y-4">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-heading text-lg font-bold text-charcoal">
            {copy.title}
          </h3>
          <PayoutStatusBadge status={live.status} />
        </div>
        <p className="mt-1 text-sm text-charcoal/70">{copy.text}</p>
        {live.status === "failed" && live.failureReason && (
          <p className="mt-1 text-xs text-error">{live.failureReason}</p>
        )}
      </div>

      <dl className="space-y-1 text-sm">
        <div className="flex justify-between">
          <dt className="text-charcoal/65">Amount</dt>
          <dd className="tabular-nums">{formatNaira(live.amount)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-charcoal/65">Fee</dt>
          <dd className="tabular-nums">{formatNaira(live.fee)}</dd>
        </div>
        <div className="flex justify-between font-bold">
          <dt>You receive</dt>
          <dd className="tabular-nums text-deep-teal">
            {formatNaira(live.netAmount)}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-charcoal/65">Reference</dt>
          <dd className="font-mono">{live.reference}</dd>
        </div>
      </dl>

      <Button type="button" variant="primary" size="md" onClick={onDone}>
        Done
      </Button>
    </div>
  );
}
