"use client";

import { useState } from "react";
import Link from "next/link";
import { Package } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatNaira, formatShortDate } from "@/lib/format";
import type { OrderStatus } from "@/types/overview";
import type { VendorOrder } from "@/types/vendorOrder";

const FILTERS: {
  key: string;
  label: string;
  match: (s: OrderStatus) => boolean;
}[] = [
  { key: "all", label: "All", match: () => true },
  { key: "ship", label: "Needs shipping", match: (s) => s === "paid" },
  {
    key: "progress",
    label: "In progress",
    match: (s) => s === "shipped" || s === "delivered",
  },
  {
    key: "done",
    label: "Completed",
    match: (s) => s === "released" || s === "refunded",
  },
  { key: "disputed", label: "Disputed", match: (s) => s === "disputed" },
];

export default function OrdersView({ orders }: { orders: VendorOrder[] }) {
  const [filterKey, setFilterKey] = useState("all");
  const filter = FILTERS.find((f) => f.key === filterKey) ?? FILTERS[0];
  const visible = orders.filter((o) => filter.match(o.status));

  if (orders.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-soft-mint/70 bg-warm-ivory p-8 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-soft-mint/60 bg-pale-sage/70 text-ocean-teal">
          <Package className="h-5 w-5" />
        </div>
        <h2 className="mt-3 font-heading text-lg font-bold text-deep-teal">
          No orders yet
        </h2>
        <p className="mx-auto mt-1 max-w-sm text-sm text-charcoal/70">
          When a buyer pays one of your payment links, the order appears here
          and you can ship it.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        role="group"
        aria-label="Filter orders"
        className="flex flex-wrap gap-2"
      >
        {FILTERS.map((f) => {
          const count = orders.filter((o) => f.match(o.status)).length;
          const active = f.key === filterKey;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilterKey(f.key)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                active
                  ? "border-deep-teal bg-deep-teal text-warm-ivory"
                  : "border-soft-mint/65 bg-warm-ivory text-charcoal hover:border-ocean-teal hover:bg-pale-sage/45"
              }`}
            >
              {f.label}{" "}
              <span className="tabular-nums opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-soft-mint/60 bg-warm-ivory p-7 text-center">
          <p className="text-sm font-semibold text-deep-teal">
            No orders in this view.
          </p>
          <p className="mt-1 text-xs text-charcoal/60">
            Switch filter tabs to see orders in other stages.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {visible.map((o) => (
            <li key={o.id}>
              <Link
                href={`/dashboard/orders/${encodeURIComponent(o.id)}`}
                className="block rounded-2xl border border-soft-mint/60 bg-warm-ivory p-4 transition-colors hover:border-ocean-teal/50 hover:bg-pale-sage/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-teal"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    {o.picture ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={o.picture}
                        alt=""
                        className="h-12 w-12 shrink-0 rounded-xl border border-soft-mint/50 object-cover"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-soft-mint/50 bg-pale-sage/65 text-ocean-teal"
                      >
                        <Package className="h-5 w-5" />
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-deep-teal">
                        {o.itemName}
                      </p>
                      <p className="mt-0.5 text-xs text-charcoal/65">
                        {o.buyerName} ·{" "}
                        <span className="font-mono tabular-nums">
                          {formatShortDate(o.paidAt ?? o.createdAt)}
                        </span>
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={o.status} />
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 border-t border-soft-mint/35 pt-3 text-xs">
                  <span className="font-mono text-sm font-bold text-deep-teal tabular-nums">
                    {formatNaira(o.amount)}
                  </span>
                  {o.status === "paid" && (
                    <span className="font-semibold text-ocean-teal">
                      Ship now →
                    </span>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
