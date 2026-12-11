import type {
  TrackedOrder,
  TrackedOrderApiResponse,
  TrackedOrderStatus,
  TrackingEvent,
  TrackingEventType,
} from "@/types/order";

const STATUSES: string[] = [
  "paid",
  "shipped",
  "delivered",
  "released",
  "disputed",
  "refunded",
] satisfies TrackedOrderStatus[];

const EVENT_TYPES: string[] = [
  "payment_verified",
  "shipped",
  "delivered",
  "payment_released",
  "dispute_submitted",
  "dispute_resolved",
  "refunded",
] satisfies TrackingEventType[];

function humanize(value: string): string {
  return value
    .split(/[_\s-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function toTrackedOrder(res: TrackedOrderApiResponse): TrackedOrder {
  const { data } = res;

  const events: TrackingEvent[] = data.events
    .filter((e) => EVENT_TYPES.includes(e.type))
    .map((e) => ({
      type: e.type as TrackingEventType,
      occurredAt: e.occurredAt,
    }))
    .sort(
      (a, b) =>
        new Date(a.occurredAt).getTime() - new Date(b.occurredAt).getTime(),
    );

  return {
    reference: data.reference,
    itemName: data.itemName,
    vendorName: data.vendorName,
    amount: data.amount,
    transactionDate: data.transactionDate,
    // An unrecognised status is shown as "held": nothing is claimed as released.
    status: STATUSES.includes(data.status)
      ? (data.status as TrackedOrderStatus)
      : "paid",
    events,
    dispute: data.dispute
      ? {
          reference: data.dispute.reference,
          reason: data.dispute.reason,
          statusLabel: humanize(data.dispute.status),
        }
      : undefined,
  };
}

import type { OrderStatus } from "@/types/overview";
import type { ApiOrder, VendorOrder } from "@/types/vendorOrder";

const KNOWN: string[] = [
  "awaiting_payment",
  "paid",
  "shipped",
  "delivered",
  "released",
  "disputed",
  "refunded",
  "cancelled",
  "expired",
];

const ALIASES: Record<string, OrderStatus> = { pending: "awaiting_payment" };

// An unrecognised value is shown as "awaiting payment", never as paid, so the
// app can never claim money arrived when it is not sure.
export function toOrderStatus(raw: string | undefined | null): OrderStatus {
  const value = (raw ?? "").trim().toLowerCase();
  if (KNOWN.includes(value)) return value as OrderStatus;
  return ALIASES[value] ?? "awaiting_payment";
}

export function toVendorOrder(api: ApiOrder): VendorOrder {
  return {
    id: api._id,
    reference: api.reference,
    trackingId: api.trackingId,
    itemName: api.item.name,
    quantity: api.item.quantity,
    amount: api.amount,
    buyerName: api.client_name,
    picture: api.item.pictures[0]?.url ?? null,
    status: toOrderStatus(api.transactionStatus),
    deliveryDays: api.duration ?? null,
    autoReleaseAt: api.autoReleaseAt ?? null,
    paidAt: api.paidAt ?? null,
    shippedAt: api.shippedAt ?? null,
    createdAt: api.createdAt,
  };
}
