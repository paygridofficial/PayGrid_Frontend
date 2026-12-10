import type {
  TrackedOrder,
  TrackedOrderApiResponse,
  TrackedOrderStatus,
  TrackingEvent,
  TrackingEventType,
} from "@/types/order";

const STATUSES: string[] = [
  "held",
  "shipped",
  "delivered",
  "released",
  "disputed",
  "refunded",
] satisfies TrackedOrderStatus[];

const EVENT_TYPES: string[] = [
  "payment_verified",
  "payment_held",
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
      : "held",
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