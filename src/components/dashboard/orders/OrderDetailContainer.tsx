"use client";

import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetOrderQuery } from "@/store/api/vendorOrderApi";
import OrderDetailView from "./OrderDetailView";
import { Loader2 } from "lucide-react";

export default function OrderDetailContainer({ id }: { id: string }) {
  const status = useAppSelector((state) => state.session.status);
  const { data, isError, refetch } = useGetOrderQuery(id, {
    skip: status !== "authenticated",
  });

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-error/40 bg-error-soft p-4 text-sm text-error"
      >
        We couldn&apos;t load this order.{" "}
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
        className="flex min-h-64 flex-col items-center justify-center gap-3 bg-warm-ivory p-8 text-center"
      >
        <Loader2
          aria-hidden="true"
          className="h-14 w-14 animate-spin text-ocean-teal"
        />
        <p className="font-mono text-xs font-medium text-charcoal/70">
          Loading order...
        </p>
        <span className="sr-only">Loading order</span>
      </div>
    );
  }

  return <OrderDetailView order={data} />;
}
