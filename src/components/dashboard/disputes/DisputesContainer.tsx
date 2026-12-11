"use client";

import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetDisputesQuery } from "@/store/api/disputesApi";
import DisputesView from "./DisputesView";

export default function DisputesContainer() {
  const status = useAppSelector((state) => state.session.status);
  const { data, isError, refetch } = useGetDisputesQuery(undefined, {
    skip: status !== "authenticated",
  });

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-error/40 bg-error-soft p-4 text-sm text-error"
      >
        We couldn&apos;t load your disputes.{" "}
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
        <span className="sr-only">Loading disputes</span>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-20 animate-pulse rounded-xl bg-charcoal/8"
          />
        ))}
      </div>
    );
  }

  return <DisputesView disputes={data} />;
}
