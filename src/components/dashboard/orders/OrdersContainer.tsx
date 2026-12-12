"use client";

import { Loader2, RefreshCw } from "lucide-react";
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
        className="flex min-h-56 flex-col items-center justify-center gap-3 bg-warm-ivory p-8 text-center"
      >
        <Loader2
          aria-hidden="true"
          className="h-7 w-7 animate-spin text-ocean-teal"
        />
        <p className="font-mono text-xs font-medium text-charcoal/70">
          Loading orders...
        </p>
        <span className="sr-only">Loading orders</span>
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
