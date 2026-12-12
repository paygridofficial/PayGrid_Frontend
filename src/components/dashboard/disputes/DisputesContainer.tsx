"use client";

import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetDisputesQuery } from "@/store/api/disputesApi";
import DisputesView from "./DisputesView";
import { Loader2 } from "lucide-react";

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
      <div
        role="status"
        aria-busy="true"
        className="flex min-h-56 flex-col items-center justify-center gap-3 bg-warm-ivory p-8 text-center"
      >
        <Loader2
          aria-hidden="true"
          className="h-7 w-7 animate-spin text-ocean-teal"
        />
        <p className="font-mono text-xs font-medium text-charcoal/70">
          Loading dispute...
        </p>
        <span className="sr-only">Loading dispute</span>
      </div>
    );
  }

  return <DisputesView disputes={data} />;
}
