"use client";

import { useState } from "react";
import { ArrowDownUp } from "lucide-react";
import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetAdminDisputesQuery } from "@/store/api/adminDisputesApi";
import {
  DISPUTE_SORT_OPTIONS,
  DISPUTE_STATUS_OPTIONS,
} from "@/config/adminDispute";
import type {
  DisputeSortBy,
  DisputeStatus,
  SortOrder,
} from "@/types/adminDispute";
// import AdminDisputesView from "./AdminDisputesView";
import AdminDisputesView from "./AdminDisputesView";
import AdminLoader from "./AdminLoader";

const PAGE_SIZE = 20;

const selectClass =
  "w-full rounded-lg border border-soft-mint/60 bg-warm-ivory px-3 py-2.5 text-sm text-charcoal transition-all focus:border-ocean-teal focus:outline-none focus:ring-2 focus:ring-soft-mint/35";

export default function AdminDisputesContainer() {
  const sessionStatus = useAppSelector((state) => state.session.status);

  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<DisputeStatus | "all">("all");
  const [sortBy, setSortBy] = useState<DisputeSortBy>("createdAt");
  const [order, setOrder] = useState<SortOrder>("desc");

  const { data, isError, isFetching, refetch } = useGetAdminDisputesQuery(
    { page, limit: PAGE_SIZE, status, sortBy, order },
    { skip: sessionStatus !== "authenticated" },
  );

  // Any filter change goes back to the first page
  const changeFilter = <T,>(setter: (value: T) => void) => (value: T) => {
    setter(value);
    setPage(1);
  };

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="dispute-status" className="mb-1.5 block text-xs font-medium text-charcoal/70">
            Status
          </label>
          <select
            id="dispute-status"
            value={status}
            onChange={(e) =>
              changeFilter(setStatus)(e.target.value as DisputeStatus | "all")
            }
            className={selectClass}
          >
            {DISPUTE_STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="dispute-sort" className="mb-1.5 block text-xs font-medium text-charcoal/70">
            Sort by
          </label>
          <select
            id="dispute-sort"
            value={sortBy}
            onChange={(e) =>
              changeFilter(setSortBy)(e.target.value as DisputeSortBy)
            }
            className={selectClass}
          >
            {DISPUTE_SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="dispute-order" className="mb-1.5 block text-xs font-medium text-charcoal/70">
            Direction
          </label>
          <div className="relative">
            <ArrowDownUp
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-9 h-3.5 w-3.5 -translate-y-1/2 text-charcoal/45"
            />
            <select
              id="dispute-order"
              value={order}
              onChange={(e) =>
                changeFilter(setOrder)(e.target.value as SortOrder)
              }
              className={selectClass}
            >
              <option value="desc">Newest first (desc)</option>
              <option value="asc">Oldest first (asc)</option>
            </select>
          </div>
        </div>
      </div>

      {isError ? (
        <div
          role="alert"
          className="rounded-xl border border-error/40 bg-error-soft p-4 text-sm text-error"
        >
          We couldn&apos;t load the disputes.{" "}
          <button
            type="button"
            onClick={() => refetch()}
            className="font-semibold underline"
          >
            Try again
          </button>
        </div>
      ) : !data ? (
        <AdminLoader
          title="Loading disputes"
          hint="Fetching every dispute on the platform..."
        />
      ) : (
        <AdminDisputesView
          items={data.items}
          meta={data.meta}
          isFetching={isFetching}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}