import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CircleCheck,
  Clock,
  Info,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import CopyButton from "./CopyButton";
import { CONFIRMABLE_STATUSES } from "@/config/delivery";
import { DISPUTABLE_STATUSES } from "@/config/dispute";
import {
  TRACKING_BANNER,
  TRACKING_EVENT_LABEL,
  type BannerTone,
} from "@/config/trackedOrder";
import { formatNaira } from "@/lib/format";
import { formatLongDate, formatTime12h } from "@/lib/orderTracking";
import type { TrackedOrder, TrackedOrderStatus } from "@/types/order";

const STATUS_ICON: Record<TrackedOrderStatus, LucideIcon> = {
  paid: ShieldCheck,
  shipped: Truck,
  delivered: PackageCheck,
  released: CircleCheck,
  disputed: Clock,
  refunded: RotateCcw,
};

const TONE_CLASS: Record<
  BannerTone,
  { box: string; icon: string; label: string }
> = {
  pending: {
    box: "bg-warning-soft/40",
    icon: "bg-warning-soft text-warning",
    label: "text-warning",
  },
  progress: {
    box: "bg-pale-sage/70",
    icon: "bg-soft-mint/25 text-ocean-teal",
    label: "text-ocean-teal",
  },
  success: {
    box: "bg-success-soft/70",
    icon: "bg-success-soft text-success",
    label: "text-success",
  },
  neutral: {
    box: "bg-charcoal/5",
    icon: "bg-charcoal/10 text-charcoal",
    label: "text-charcoal/70",
  },
};

const cardClass =
  "rounded-2xl border border-charcoal/10 bg-white p-5 sm:p-6";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-charcoal/15 py-3.5 text-sm">
      <dt className="font-medium text-charcoal">{label}</dt>
      <dd className="min-w-0 text-right font-medium wrap-break-word text-charcoal">
        {value}
      </dd>
    </div>
  );
}

export default function OrderTrackingView({
  order,
  trackingId,
}: {
  order: TrackedOrder;
  /** The tracking ID from the URL. Needed to link to the dispute and confirm pages. */
  trackingId?: string;
}) {
  const canDispute =
    Boolean(trackingId) &&
    !order.dispute &&
    DISPUTABLE_STATUSES.includes(order.status);
    console.log(order.deliveryCode)

  const canConfirm =
    Boolean(trackingId) &&
    !order.dispute &&
    CONFIRMABLE_STATUSES.includes(order.status);

  // The delivery code is only useful until the payment is released.
  const showDeliveryCode =
    Boolean(order.deliveryCode) && CONFIRMABLE_STATUSES.includes(order.status);
    console.log(CONFIRMABLE_STATUSES)

  const canConfirm =
    Boolean(trackingId) &&
    !order.dispute &&
    CONFIRMABLE_STATUSES.includes(order.status);

  // The delivery code is only useful until the payment is released.
  const showDeliveryCode =
    Boolean(order.deliveryCode) && CONFIRMABLE_STATUSES.includes(order.status);

  const pictures = order.item?.pictures ?? [];
  const buyer = order.buyer;
  const hasBuyer = Boolean(buyer?.name || buyer?.email || buyer?.phone);

  const banner = TRACKING_BANNER[order.status];
  const tone = TONE_CLASS[banner.tone];
  const StatusIcon = STATUS_ICON[order.status];

  // While a dispute is open, its last step shows as "in progress".
  const lastIsPending =
    order.status === "disputed" &&
    order.events.at(-1)?.type === "dispute_submitted";

  return (
    <div className="pb-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg py-1 pr-2 text-sm font-medium text-charcoal transition-colors hover:text-ocean-teal focus-visible:ring-2 focus-visible:ring-soft-mint focus-visible:outline-none sm:text-base"
      >
        <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        <span>Back</span>
      </Link>

      <header className="mt-9">
        <p className="text-base text-charcoal">Order tracking</p>
        <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
          {order.itemName}
        </h1>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-charcoal">
          <span>
            Transaction reference:{" "}
            <span className="font-semibold text-ocean-teal">
              {order.reference}
            </span>
          </span>
          <span>{formatLongDate(order.transactionDate)}</span>
        </p>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-stretch lg:gap-9">
        <div className="space-y-6">
          <section className={cardClass} aria-labelledby="current-status">
            <h2
              id="current-status"
              className="text-base font-normal text-charcoal"
            >
              Current Status
            </h2>

            <div className={`mt-5 flex gap-4 rounded-2xl p-5 ${tone.box}`}>
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tone.icon}`}
              >
                <StatusIcon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <p className={`text-sm font-semibold ${tone.label}`}>
                  {banner.label}
                </p>
                <p className="mt-1.5 font-heading text-lg font-semibold text-charcoal">
                  {banner.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/60">
                  {banner.description}
                </p>
              </div>
            </div>
          </section>

          <section className={cardClass} aria-labelledby="item-details">
            <h2
              id="item-details"
              className="text-base font-normal text-charcoal"
            >
              Item Details
            </h2>

            {pictures.length > 0 && (
              <div className="mt-5 flex gap-3 overflow-x-auto">
                {pictures.map((url) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={url}
                    src={url}
                    alt={order.itemName}
                    loading="lazy"
                    className="h-32 w-32 shrink-0 rounded-xl border border-charcoal/10 object-cover"
                  />
                ))}
              </div>
            )}

            <dl className="mt-4">
              <Row label="Item" value={order.itemName} />
              {order.item?.description && (
                <Row label="Description" value={order.item.description} />
              )}
              {order.item?.quantity !== undefined && (
                <Row label="Quantity" value={String(order.item.quantity)} />
              )}
              {order.item?.unitPrice !== undefined && (
                <Row
                  label="Unit Price"
                  value={formatNaira(order.item.unitPrice)}
                />
              )}
            </dl>
          </section>

          <section className={cardClass} aria-labelledby="order-timeline">
            <h2
              id="order-timeline"
              className="text-base font-normal text-charcoal"
            >
              Order Timeline
            </h2>

            <ol className="mt-5">
              {order.events.map((event, index) => {
                const isLast = index === order.events.length - 1;
                const pending = isLast && lastIsPending;

                return (
                  <li
                    key={`${index}-${event.type}`}
                    className="relative flex gap-4 pb-8 last:pb-0"
                  >
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="absolute top-12 bottom-0 left-6 w-px -translate-x-1/2 bg-charcoal/40"
                      />
                    )}
                    <span
                      className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
                        pending
                          ? "bg-warning-soft text-warning"
                          : "bg-pale-sage text-charcoal"
                      }`}
                    >
                      {pending ? (
                        <Clock className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Check className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                    <div className="pt-0.5">
                      <p className="text-sm font-semibold text-charcoal">
                        {TRACKING_EVENT_LABEL[event.type]}
                      </p>
                      <p className="mt-1 flex flex-wrap gap-x-3 text-sm text-charcoal/65">
                        <span>{formatLongDate(event.occurredAt)}</span>
                        <span>{formatTime12h(event.occurredAt)}</span>
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        <aside
          className={`${cardClass} flex flex-col`}
          aria-labelledby="order-summary"
        >
          <h2
            id="order-summary"
            className="text-base font-normal text-charcoal"
          >
            Order Summary
          </h2>

          <dl className="mt-4">
            {order.vendorName && (
              <Row label="Vendor" value={order.vendorName} />
            )}
            <Row label="Amount" value={formatNaira(order.amount)} />
            {order.trackingId && (
              <Row label="Tracking ID" value={order.trackingId} />
            )}
            {order.orderedAt && (
              <Row label="Order Date" value={formatLongDate(order.orderedAt)} />
            )}
            <Row
              label="Payment Date"
              value={`${formatLongDate(order.transactionDate)}, ${formatTime12h(order.transactionDate)}`}
            />
          </dl>

          {hasBuyer && (
            <div className="mt-8">
              <p className="text-sm text-charcoal/60">Buyer details</p>
              <dl className="mt-3">
                {buyer?.name && <Row label="Name" value={buyer.name} />}
                {buyer?.email && <Row label="Email" value={buyer.email} />}
                {buyer?.phone && <Row label="Phone" value={buyer.phone} />}
              </dl>
            </div>
          )}

          {showDeliveryCode && (
            <div className="mt-8 rounded-2xl bg-pale-sage/70 p-4 text-center">
              <p className="text-sm text-charcoal/60">Delivery code</p>
              <p className="mt-1 font-heading text-2xl font-bold tracking-[0.3em] text-ocean-teal">
                {order.deliveryCode}
              </p>
              <CopyButton
                value={order.deliveryCode as string}
                label="delivery code"
              />
              <p className="mt-2 text-xs text-charcoal/60">
                Keep this code private.
              </p>
            </div>
          )}

          {order.dispute && (
            <div className="mt-8">
              <div className="flex items-center justify-between gap-4 text-sm">
                <p className="text-charcoal/60">Dispute reference</p>
                <p className="font-semibold text-ocean-teal">
                  {order.dispute.reference}
                </p>
              </div>
              <dl className="mt-3">
                <Row label="Reason" value={order.dispute.reason} />
                <Row label="Status" value={order.dispute.statusLabel} />
                {order.dispute.respondBy && !order.dispute.resolution && (
                  <Row
                    label="Vendor must reply by"
                    value={`${formatLongDate(order.dispute.respondBy)}, ${formatTime12h(order.dispute.respondBy)}`}
                  />
                )}
                {order.dispute.resolution && (
                  <>
                    <Row
                      label="Outcome"
                      value={order.dispute.resolution.outcomeLabel}
                    />
                    <Row
                      label="Refund"
                      value={formatNaira(order.dispute.resolution.refundAmount)}
                    />
                  </>
                )}
              </dl>
              {order.dispute.resolution?.reason && (
                <p className="mt-3 text-sm leading-relaxed text-charcoal/60">
                  {order.dispute.resolution.reason}
                </p>
              )}
            </div>
          )}

          {(canConfirm || canDispute) && (
            <div className="mt-8 space-y-8">
              {canConfirm && (
                <div>
                  <p className="text-sm leading-relaxed text-charcoal/60">
                    Received your order and happy with it? Confirm delivery to
                    release your payment to the vendor.
                  </p>
                  <div
                    role="note"
                    className="mt-3 flex items-start gap-2.5 rounded-xl border border-warning/25 bg-warning-soft/60 px-3.5 py-3 text-xs leading-relaxed text-charcoal/80"
                  >
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                      aria-hidden="true"
                    />
                    <p>
                      {showDeliveryCode
                        ? "Before you continue, copy your delivery code from the box above, or find it in the payment confirmation email we sent you. You will need it on the next screen."
                        : "Before you continue, find your delivery code in the payment confirmation email we sent you. You will need it on the next screen."}
                    </p>
                  </div>
                  <Link
                    href={`/orders/track/${encodeURIComponent(trackingId as string)}/confirm`}
                    className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-deep-teal text-sm font-semibold text-white transition-colors hover:bg-ocean-teal focus-visible:ring-2 focus-visible:ring-soft-mint focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    Confirm delivery
                  </Link>
                </div>
              )}

              {canDispute && (
                <div>
                  <p className="text-sm leading-relaxed text-charcoal/60">
                    Something wrong with your order? Raise a dispute and
                    we&apos;ll pause the vendor&apos;s payout while we look into
                    it.
                  </p>
                  <Link
                    href={`/orders/track/${encodeURIComponent(trackingId as string)}/dispute`}
                    className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-2xl border border-ocean-teal text-sm font-semibold text-ocean-teal transition-colors hover:bg-pale-sage/60 focus-visible:ring-2 focus-visible:ring-soft-mint focus-visible:outline-none"
                  >
                    Raise a dispute
                  </Link>
                </div>
              )}
            </div>
          )}

          <div className="mt-auto pt-12 text-center">
            <Link
              href="/"
              className="text-sm font-semibold text-deep-teal transition-colors hover:text-ocean-teal hover:underline focus-visible:ring-2 focus-visible:ring-soft-mint focus-visible:outline-none"
            >
              Return to Home
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}