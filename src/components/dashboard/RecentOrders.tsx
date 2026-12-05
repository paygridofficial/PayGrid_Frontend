import Link from "next/link";
import { ArrowUpRight, ReceiptText } from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatNaira, formatShortDate } from "@/lib/format";
import type { OverviewOrder } from "@/types/overview";

/** Settlement & payout timing cue for a given order state. */
function PayoutNote({ order }: { order: OverviewOrder }) {
  switch (order.status) {
    case "paid":
      return (
        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ocean-teal">
          <span className="h-1.5 w-1.5 rounded-full bg-ocean-teal" />
          <span>Ship now</span>
        </span>
      );
    case "shipped":
    case "delivered":
      return (
        <span className="font-mono text-xs text-deep-teal/85 tabular-nums">
          {order.payoutDate
            ? `Est. ${formatShortDate(order.payoutDate)}`
            : "Settlement pending"}
        </span>
      );
    case "released":
      return (
        <span className="font-mono text-xs text-charcoal/75 tabular-nums">
          {order.payoutDate
            ? `Settled ${formatShortDate(order.payoutDate)}`
            : "Settled"}
        </span>
      );
    case "disputed":
      return (
        <span className="font-mono text-xs font-medium text-warning">
          On hold · Review
        </span>
      );
    default:
      return (
        <span
          aria-label="Not applicable"
          className="font-mono text-xs text-charcoal/40"
        >
          &mdash;
        </span>
      );
  }
}

export default function RecentOrders({ orders }: { orders: OverviewOrder[] }) {
  return (
    <section aria-labelledby="recent-orders-title" className="space-y-3">
      {/* Header row */}
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <h2
            id="recent-orders-title"
            className="font-heading text-base font-bold tracking-tight text-deep-teal sm:text-lg"
          >
            Recent orders
          </h2>
          {orders.length > 0 && (
            <span className="rounded-md bg-pale-sage px-2 py-0.5 font-mono text-[11px] font-semibold text-ocean-teal tabular-nums">
              {String(orders.length).padStart(2, "0")}
            </span>
          )}
        </div>

        <Link
          href="/dashboard/orders"
          className="group inline-flex items-center gap-1 rounded text-xs font-semibold text-ocean-teal transition-colors hover:text-deep-teal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-teal sm:text-sm"
        >
          <span>View all orders</span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="flex items-center gap-3.5 rounded-2xl border border-deep-teal/12 bg-warm-ivory px-5 py-4">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pale-sage text-ocean-teal"
          >
            <ReceiptText className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-deep-teal">
              No recent orders yet
            </p>
            <p className="text-xs text-charcoal/70">
              Paid buyer requests and active settlements will appear here.
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Desktop ledger table */}
          <div className="hidden overflow-hidden rounded-2xl border border-deep-teal/12 bg-white shadow-2xs md:block">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Your most recent orders</caption>
              <thead>
                <tr className="border-b border-deep-teal/10 bg-warm-ivory/80 font-mono text-[10px] font-semibold tracking-[0.14em] text-charcoal/60 uppercase">
                  <th scope="col" className="px-5 py-3">
                    Buyer &amp; item
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Amount
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Status
                  </th>
                  <th scope="col" className="px-5 py-3 text-right">
                    Payout schedule
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-deep-teal/8">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="group transition-colors duration-150 hover:bg-pale-sage/35"
                  >
                    <td className="px-5 py-3.5">
                      <div className="min-w-0">
                        <Link
                          href={`/dashboard/orders/${order.id}`}
                          className="inline-flex items-center gap-1 rounded font-semibold text-deep-teal transition-colors group-hover:text-ocean-teal hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-teal"
                        >
                          <span>{order.buyerName}</span>
                        </Link>
                        <p className="mt-0.5 truncate text-xs text-charcoal/65">
                          {order.item}
                        </p>
                      </div>
                    </td>

                    <td className="px-4 py-3.5 text-right font-heading text-sm font-bold text-deep-teal tabular-nums">
                      {formatNaira(order.amount)}
                    </td>

                    <td className="px-4 py-3.5">
                      <StatusBadge status={order.status} />
                    </td>

                    <td className="px-5 py-3.5 text-right">
                      <PayoutNote order={order} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile compact activity feed */}
          <ul className="divide-y divide-deep-teal/10 overflow-hidden rounded-2xl border border-deep-teal/12 bg-white shadow-2xs md:hidden">
            {orders.map((order) => (
              <li
                key={order.id}
                className="p-4 transition-colors duration-150 hover:bg-pale-sage/30"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      href={`/dashboard/orders/${order.id}`}
                      className="rounded text-sm font-semibold text-deep-teal hover:text-ocean-teal hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-teal"
                    >
                      {order.buyerName}
                    </Link>
                    <p className="mt-0.5 truncate text-xs text-charcoal/65">
                      {order.item}
                    </p>
                  </div>

                  <p className="shrink-0 font-heading text-sm font-bold text-deep-teal tabular-nums">
                    {formatNaira(order.amount)}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 border-t border-deep-teal/8 pt-2.5">
                  <StatusBadge status={order.status} />
                  <PayoutNote order={order} />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
