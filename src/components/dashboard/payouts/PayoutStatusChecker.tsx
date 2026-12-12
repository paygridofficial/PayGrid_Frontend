"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { getApiErrorMessage } from "@/lib/errors";
import { useVerifyUntilSettled } from "@/lib/useVerifyUntilSettled";
import { useVerifyPayoutMutation } from "@/store/api/payoutsApi";

// Shown while a payout is pending. It checks by itself for a short while, and
// the vendor can also check by hand. When the payout settles, the page above
// refetches and this component is removed.
export default function PayoutStatusChecker({
  reference,
}: {
  reference: string;
}) {
  const [verify, { isLoading }] = useVerifyPayoutMutation();
  const [message, setMessage] = useState<string | null>(null);

  useVerifyUntilSettled(reference, true);

  const handleCheck = async () => {
    setMessage(null);
    try {
      const payout = await verify(reference).unwrap();
      if (payout.status === "pending")
        setMessage("Still processing. We will keep checking.");
    } catch (err) {
      setMessage(
        getApiErrorMessage(
          err,
          "We couldn't check the status. Please try again.",
        ),
      );
    }
  };

  return (
    <div className="rounded-xl border border-soft-mint/50 bg-pale-sage/40 p-4">
      <p className="text-sm text-charcoal/80">
        This payout is being processed. This page updates by itself.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={handleCheck}
          loading={isLoading}
          loadingText="Checking…"
        >
          Check status
        </Button>
        {message && (
          <p role="status" className="text-xs font-medium text-charcoal/75">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
