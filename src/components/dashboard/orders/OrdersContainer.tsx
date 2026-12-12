"use client";

import { RefreshCw } from "lucide-react";
import { useGetOrdersQuery } from "@/store/api/vendorOrderApi";
import { useAppSelector } from "@/store/hooks/useSelector";
import OrdersView from "./OrdersView";

export default function OrdersContainer() {
  const status = useAppSelector((state) => state.session.status);
  const { data, isError, refetch } = useGetOrdersQuery(undefined, {
    skip: status !== "authenticated",
  });

  if (isError) {
    return (
      <div
        role="alert"
        className="flex flex-col gap-3 rounded-2xl border border-error/35 bg-error-soft p-5 text-sm text-error sm:flex-row sm:items-center sm:justify-between"
      >
        <p className="font-medium">
          We couldn&apos;t load your orders. Please try again.
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-error/35 bg-warm-ivory px-3.5 py-2 text-xs font-semibold text-error transition-colors hover:bg-error hover:text-warm-ivory"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>Try again</span>
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div
        role="status"
        aria-busy="true"
        className="space-y-3 rounded-2xl border border-soft-mint/60 bg-warm-ivory p-4"
      >
        <span className="sr-only">Loading orders</span>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex animate-pulse items-center justify-between gap-4 rounded-xl border border-soft-mint/40 bg-pale-sage/45 px-4 py-3.5"
          >
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-4 w-40 rounded-md bg-deep-teal/15" />
              <div className="h-3 w-56 rounded-md bg-deep-teal/10" />
            </div>
            <div className="h-6 w-20 shrink-0 rounded-full bg-ocean-teal/15" />
          </div>
        ))}
      </div>
    );
  }

  // The list can also hold links that have not been paid. Orders start at payment.
  const orders = data.orders.filter(
    (o) => !["awaiting_payment", "cancelled", "expired"].includes(o.status),
  );

  return (
    <div className="space-y-4">
      <OrdersView orders={orders} />
      {data.meta.hasNextPage && (
        <div className="rounded-xl border border-soft-mint/60 bg-pale-sage/45 px-4 py-2.5 text-center">
          <p className="font-mono text-xs text-charcoal/70 tabular-nums">
            Showing the latest {data.meta.limit} of {data.meta.total} payments.
          </p>
        </div>
      )}
    </div>
  );
}
