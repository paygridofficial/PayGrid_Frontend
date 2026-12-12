import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Package,
  ShieldAlert,
  Truck,
} from "lucide-react";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatNaira } from "@/lib/format";
import type { VendorOrder } from "@/types/vendorOrder";
import ShareTrackingLink from "./ShareTrackingLink";
import MarkShippedForm from "./MarkShippedForm";

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Africa/Lagos",
});

const card = "rounded-2xl border border-soft-mint/65 bg-warm-ivory p-5 sm:p-6";

function Row({
  label,
  value,
  monoValue = false,
  emphasis = false,
}: {
  label: string;
  value: string;
  monoValue?: boolean;
  emphasis?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
      <dt className="text-charcoal/65">{label}</dt>
      <dd
        className={`text-right ${
          emphasis
            ? "font-mono text-base font-bold text-deep-teal tabular-nums"
            : monoValue
              ? "font-mono text-xs font-semibold text-charcoal tabular-nums"
              : "font-medium text-charcoal"
        }`}
      >
        {value}
      </dd>
    </div>
  );
}

export default function OrderDetailView({ order }: { order: VendorOrder }) {
  const hasActionPanel = order.status === "paid" || order.status === "shipped";

  return (
    <div className="space-y-6">
      {/* Top Bar & Header */}
      <header className="space-y-4 rounded-2xl border border-soft-mint/65 bg-warm-ivory p-5 sm:p-6">
        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ocean-teal transition-colors hover:text-deep-teal"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All orders</span>
        </Link>

        <div className="flex flex-col gap-4 border-t border-soft-mint/45 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3.5">
            {order.picture && (
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-soft-mint/65 bg-pale-sage/50 sm:h-16 sm:w-16">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={order.picture}
                  alt={order.itemName}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="min-w-0 space-y-1">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-ocean-teal uppercase">
                Order · {order.reference}
              </span>
              <h1 className="truncate font-heading text-2xl font-bold tracking-tight text-deep-teal sm:text-3xl">
                {order.itemName}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:shrink-0 sm:justify-end">
            <span className="font-mono text-lg font-bold text-deep-teal tabular-nums">
              {formatNaira(order.amount)}
            </span>
            <StatusBadge status={order.status} />
          </div>
        </div>
      </header>

      {/* Main Split Layout */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Summary & Status */}
        <div
          className={`space-y-6 ${hasActionPanel ? "lg:col-span-7" : "lg:col-span-12"}`}
        >
          <section aria-labelledby="order-summary" className={card}>
            <div className="mb-2 flex items-center justify-between gap-2 border-b border-soft-mint/45 pb-3">
              <h2
                id="order-summary"
                className="font-heading text-base font-bold text-deep-teal"
              >
                Order summary
              </h2>
              <span className="rounded-md border border-soft-mint/60 bg-pale-sage/60 px-2 py-0.5 font-mono text-xs text-charcoal/70">
                {order.reference}
              </span>
            </div>

            <dl className="divide-y divide-soft-mint/35">
              <Row label="Buyer" value={order.buyerName} />
              <Row label="Quantity" value={String(order.quantity)} monoValue />
              <Row label="Total" value={formatNaira(order.amount)} emphasis />
              {order.paidAt && (
                <Row
                  label="Paid"
                  value={dateFormat.format(new Date(order.paidAt))}
                  monoValue
                />
              )}
              {order.shippedAt && (
                <Row
                  label="Shipped"
                  value={dateFormat.format(new Date(order.shippedAt))}
                  monoValue
                />
              )}
              {order.autoReleaseAt && (
                <Row
                  label="Paid out automatically by"
                  value={dateFormat.format(new Date(order.autoReleaseAt))}
                  monoValue
                />
              )}
            </dl>
          </section>

          {order.status === "delivered" && (
            <div className="flex items-start gap-3 rounded-2xl border border-soft-mint/75 bg-pale-sage/65 p-5 text-sm text-charcoal">
              <Package className="mt-0.5 h-5 w-5 shrink-0 text-ocean-teal" />
              <p className="leading-relaxed text-deep-teal/90">
                The buyer confirmed delivery. Your payout is on its way.
              </p>
            </div>
          )}

          {order.status === "disputed" && (
            <div className="flex items-start gap-3 rounded-2xl border border-error/30 bg-error-soft p-5 text-sm text-charcoal">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-error" />
              <p className="leading-relaxed">
                The buyer reported a problem with this order. Your payout is
                paused.{" "}
                <Link
                  href="/dashboard/disputes"
                  className="font-semibold text-ocean-teal underline-offset-2 hover:text-deep-teal hover:underline"
                >
                  Reply on the Disputes page
                </Link>
                .
              </p>
            </div>
          )}

          {order.status === "released" && (
            <div className="flex items-start gap-3 rounded-2xl border border-success/30 bg-success-soft p-5 text-sm text-charcoal">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
              <p className="leading-relaxed">
                This order is complete and you have been paid.
              </p>
            </div>
          )}

          {order.status === "refunded" && (
            <div className="flex items-start gap-3 rounded-2xl border border-soft-mint/65 bg-pale-sage/45 p-5 text-sm text-charcoal">
              <Package className="mt-0.5 h-5 w-5 shrink-0 text-charcoal/65" />
              <p className="leading-relaxed text-charcoal/80">
                This order was refunded to the buyer.
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Action Panel */}
        {hasActionPanel && (
          <div className="space-y-6 lg:col-span-5">
            {order.status === "paid" && (
              <section aria-labelledby="order-ship" className={card}>
                <div className="mb-4 flex items-center gap-2.5 border-b border-soft-mint/45 pb-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-soft-mint/60 bg-pale-sage/75 text-ocean-teal">
                    <Truck className="h-4 w-4" />
                  </span>
                  <h2
                    id="order-ship"
                    className="font-heading text-base font-bold text-deep-teal"
                  >
                    Ship this order
                  </h2>
                </div>
                <MarkShippedForm
                  id={order.id}
                  deliveryDays={order.deliveryDays}
                />
              </section>
            )}

            {order.status === "shipped" && (
              <section aria-labelledby="order-track" className={card}>
                <div className="mb-3 flex items-center gap-2.5 border-b border-soft-mint/45 pb-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-soft-mint/60 bg-pale-sage/75 text-ocean-teal">
                    <Truck className="h-4 w-4" />
                  </span>
                  <h2
                    id="order-track"
                    className="font-heading text-base font-bold text-deep-teal"
                  >
                    Waiting for your buyer
                  </h2>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-charcoal/75">
                  Send the buyer their tracking link. They can confirm delivery
                  there. If they don&apos;t respond, you are paid automatically
                  on the date in the summary.
                </p>
                <ShareTrackingLink
                  trackingId={order.trackingId}
                  itemName={order.itemName}
                />
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
