"use client";

import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetDisputeQuery } from "@/store/api/disputesApi";
import DisputeDetailView from "./DisputeDetailView";
import { Loader2 } from "lucide-react";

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
      <div
        role="status"
        aria-busy="true"
        className="flex min-h-56 flex-col items-center justify-center gap-3 rounded-2xl border border-soft-mint/60 bg-warm-ivory p-8 text-center"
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

  return <DisputeDetailView dispute={data} />;
}
