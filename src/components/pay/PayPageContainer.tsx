"use client";

import { useGetPaymentLinkQuery } from "@/store/api/transactionsApi";
import PaySkeleton from "./PaySkeleton";
import PayView from "./PayView";

const USING_SAMPLE_DATA = true; // set to false once the real endpoint is wired

function isNotFound(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    (error as { status: unknown }).status === 404
  );
}

export default function PayPageContainer({ reference }: { reference: string }) {
  const { data, error, isLoading, refetch } = useGetPaymentLinkQuery(reference);

  if (isLoading) return <PaySkeleton />;

  if (isNotFound(error)) {
    return (
      <div className="rounded-2xl border border-soft-mint/50 bg-white p-6 text-center">
        <h1 className="font-heading text-xl font-bold text-charcoal">
          We can&apos;t find this payment link
        </h1>
        <p className="mt-1 text-sm text-charcoal/70">
          Check the link you were sent, or ask the seller for a new one.
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div
        role="alert"
        className="rounded-2xl border border-error/40 bg-error-soft p-6 text-center text-sm text-error"
      >
        We couldn&apos;t load this payment.{" "}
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

  return (
    <>
      <PayView link={data} />
    </>
  );
}
