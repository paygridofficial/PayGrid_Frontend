"use client";

import { useEffect, useState } from "react";
import { toUiStatus } from "@/lib/paymentStatus";
import { useSessionStorageValue } from "@/lib/useSessionStorageValue";
import { useLazyGetPaymentStatusQuery } from "@/store/api/transactionsApi";
import PaymentStatusView, { type StatusPhase } from "./PaymentStatusView";

const CHECK_EVERY_MS = 3000;
const MAX_CHECKS = 20; // about one minute

const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

export default function PaymentStatusContainer({
  reference,
}: {
  reference: string | null;
}) {
  const [check] = useLazyGetPaymentStatusQuery();
  const [outcome, setOutcome] =
    useState<Exclude<StatusPhase, "missing">>("checking");
  const [runId, setRunId] = useState(0);
  const [trackingId, setTrackingId] = useState<string | null>(null);
  const linkReference = useSessionStorageValue(
    reference ? `paygrid:link:${reference}` : "",
  );

  useEffect(() => {
    if (!reference) return;
    let cancelled = false;

    async function run(ref: string) {
      for (let i = 0; i < MAX_CHECKS; i++) {
        let status = toUiStatus("");
        try {
          const result = await check(ref).unwrap();
          status = toUiStatus(result.paymentStatus);
          if (result.trackingId && !cancelled) setTrackingId(result.trackingId);
        } catch {
          // A failed request is not a failed payment: keep checking.
        }
        if (cancelled) return;

        if (status === "paid" || status === "failed") {
          setOutcome(status);
          return;
        }
        await sleep(CHECK_EVERY_MS);
        if (cancelled) return;
      }
      setOutcome("unconfirmed");
    }

    void run(reference);
    return () => {
      cancelled = true;
    };
  }, [check, reference, runId]);

  const checkAgain = () => {
    setOutcome("checking");
    setRunId((id) => id + 1);
  };

  return (
    <PaymentStatusView
      phase={reference ? outcome : "missing"}
      reference={reference}
      trackingId={trackingId}
      linkReference={linkReference}
      onCheckAgain={checkAgain}
    />
  );
}