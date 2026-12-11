"use client";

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
        className="rounded-xl border border-error/40 bg-error-soft p-4 text-sm text-error"
      >
        We couldn&apos;t load your orders.{" "}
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
        <span className="sr-only">Loading orders</span>
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-20 animate-pulse rounded-xl bg-charcoal/8"
          />
        ))}
      </div>
    );
  }

  // The list can also hold links that have not been paid. Orders start at payment.
  const orders = data.orders.filter(
    (o) => !["awaiting_payment", "cancelled", "expired"].includes(o.status),
  );

  return (
    <div className="space-y-3">
      <OrdersView orders={orders} />
      {data.meta.hasNextPage && (
        <p className="text-center text-xs text-charcoal/60">
          Showing the latest {data.meta.limit} of {data.meta.total} payments.
        </p>
      )}
    </div>
  );
}
