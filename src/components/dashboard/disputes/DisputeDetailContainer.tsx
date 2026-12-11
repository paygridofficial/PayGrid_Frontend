"use client";

import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetDisputeQuery } from "@/store/api/disputesApi";
import DisputeDetailView from "./DisputeDetailView";

export default function DisputeDetailContainer({ id }: { id: string }) {
  const status = useAppSelector((state) => state.session.status);
  const { data, isError, refetch } = useGetDisputeQuery(id, {
    skip: status !== "authenticated",
  });

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-error/40 bg-error-soft p-4 text-sm text-error"
      >
        We couldn&apos;t load this dispute.{" "}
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
        <span className="sr-only">Loading dispute</span>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-28 animate-pulse rounded-2xl bg-charcoal/8"
          />
        ))}
      </div>
    );
  }

  return <DisputeDetailView dispute={data} />;
}
