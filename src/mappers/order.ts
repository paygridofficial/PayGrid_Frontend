import type {
  CreateDisputeResult,
  DisputeApiResponse,
  TrackedDispute,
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

const byTime = (a: TrackingEvent, b: TrackingEvent) =>
  new Date(a.occurredAt).getTime() - new Date(b.occurredAt).getTime();

export function toTrackedOrder(res: TrackedOrderApiResponse): TrackedOrder {
  const { data } = res;

  const events: TrackingEvent[] = (data.events ?? [])
    .filter((e) => EVENT_TYPES.includes(e.type))
    .map((e) => ({
      type: e.type as TrackingEventType,
      occurredAt: e.occurredAt,
    }))
    .sort(byTime);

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

/** POST /disputes response -> what the tracking page shows. */
export function toDisputeResult(res: DisputeApiResponse): CreateDisputeResult {
  const { data } = res;

  const dispute: TrackedDispute = {
    // Short, readable id for the buyer, e.g. "DP-81A9F2"
    reference: `DP-${data.id.slice(-6).toUpperCase()}`,
    reason: humanize(data.reason),
    statusLabel: humanize(data.status),
    description: data.description,
    respondBy: data.respondBy,
    createdAt: data.createdAt,
    resolution: data.resolution
      ? {
          outcomeLabel: humanize(data.resolution.outcome),
          refundAmount: data.resolution.refundAmount,
          reason: data.resolution.reason,
          resolvedAt: data.resolution.resolvedAt,
        }
      : undefined,
  };

  return { message: res.message, dispute };
}

/**
 * Puts a freshly raised dispute onto the order the buyer already has open,
 * so the tracking page updates without fetching again (the code is single-use).
 */
export function applyDisputeToOrder(
  order: TrackedOrder,
  dispute: TrackedDispute,
): TrackedOrder {
  const events = [...order.events];
  const has = (type: TrackingEventType) => events.some((e) => e.type === type);

  if (!has("dispute_submitted")) {
    events.push({
      type: "dispute_submitted",
      occurredAt: dispute.createdAt ?? new Date().toISOString(),
    });
  }
  if (dispute.resolution && !has("dispute_resolved")) {
    events.push({
      type: "dispute_resolved",
      occurredAt: dispute.resolution.resolvedAt,
    });
  }

  return {
    ...order,
    status: dispute.resolution ? order.status : "disputed",
    events: events.sort(byTime),
    dispute,
  };
}