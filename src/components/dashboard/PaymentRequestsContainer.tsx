"use client";

import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetPaymentRequestsQuery } from "@/store/api/paymentRequestsApi";
import PaymentRequestsView from "./PaymentRequestsView";

export default function PaymentRequestsContainer() {
  const status = useAppSelector((state) => state.session.status);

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
      <div
        role="status"
        aria-live="polite"
        aria-busy="true"
        className="flex min-h-64 w-full flex-col items-center justify-center px-6 py-12 text-center"
      >
        <div className="relative flex h-11 w-11 items-center justify-center">
          <span
            aria-hidden="true"
            className="h-11 w-11 rounded-full border-4 border-pale-sage border-t-ocean-teal motion-safe:animate-spin"
          />
        </div>

        <p className="mt-4 font-heading text-base font-bold text-deep-teal">
          Loading payment requests
        </p>
        <p className="mt-1 text-xs text-charcoal/65">
          Fetching your active and past payment links...
        </p>
      </div>
    );
  }

  return (
    <>
      <PaymentRequestsView items={data} />
    </>
  );
}
