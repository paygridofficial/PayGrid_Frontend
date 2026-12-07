"use client";

import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetPaymentRequestsQuery } from "@/store/api/paymentRequestsApi";
import PaymentRequestsView from "./PaymentRequestsView";

const USING_SAMPLE_DATA = true; // set to false once the real endpoint is wired

export default function PaymentRequestsContainer() {
  const status = useAppSelector((state) => state.session.status);

  // skip: wait until the session is ready, so the request never goes out without a token.
  const { data, isError, refetch } = useGetPaymentRequestsQuery(undefined, {
    skip: status !== "authenticated",
  });

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-error/40 bg-error-soft p-4 text-sm text-error"
      >
        We couldn&apos;t load your payment requests.{" "}
        <button
          type="button"
          onClick={() => refetch()}
          className="font-semibold underline"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div role="status" aria-busy="true" className="space-y-3">
        <span className="sr-only">Loading payment requests</span>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-16 animate-pulse rounded-xl bg-charcoal/8"
          />
        ))}
      </div>
    );
  }

  return (
    <>
      <PaymentRequestsView items={data} />
    </>
  );
}
