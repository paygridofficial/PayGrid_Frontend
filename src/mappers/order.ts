import type {
  ConfirmDeliveryApiResponse,
  ConfirmDeliveryResult,
  CreateDisputeResult,
  DisputeApiResponse,
  TrackedDispute,
  TrackedOrder,
  TrackedOrderApiResponse,
  TrackedOrderStatus,
  TrackingEvent,
  TrackingEventType,
} from "@/types/order";
import { OrderStatus } from "@/types/overview";
import { ApiOrder, VendorOrder } from "@/types/vendorOrder";

// API transactionStatus -> what the buyer sees. "paid" means PayGrid is holding the money.
const STATUS_MAP: Record<string, TrackedOrderStatus> = {
  paid: "paid",
  // held: "held",
  shipped: "shipped",
  delivered: "delivered",
  released: "released",
  completed: "released",
  disputed: "disputed",
  refunded: "refunded",
};

// The timeline step that marks each status.
const STATUS_EVENT: Partial<Record<TrackedOrderStatus, TrackingEventType>> = {
  shipped: "shipped",
  delivered: "delivered",
  released: "payment_released",
  disputed: "dispute_submitted",
  refunded: "refunded",
};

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

  // An unrecognised status is shown as "held": nothing is claimed as released.
  const status: TrackedOrderStatus =
    STATUS_MAP[String(data.transactionStatus ?? "").toLowerCase()] ?? "held";

  const paidAt = data.paidAt ?? data.createdAt;

  // The API sends no event list, so the timeline is built from the dates it does send.
  const events: TrackingEvent[] = [
    { type: "payment_verified", occurredAt: paidAt },
    // { type: "payment_held", occurredAt: paidAt },
  ];

  const dated: [TrackingEventType, string | undefined][] = [
    ["shipped", data.shippedAt],
    ["delivered", data.deliveredAt],
    ["payment_released", data.releasedAt],
    ["dispute_submitted", data.disputedAt],
    ["refunded", data.refundedAt],
  ];
  for (const [type, occurredAt] of dated) {
    if (occurredAt) events.push({ type, occurredAt });
  }

  // The current status always gets a step. Without its own date, use the last update.
  const current = STATUS_EVENT[status];
  if (current && !events.some((e) => e.type === current)) {
    events.push({ type: current, occurredAt: data.updatedAt ?? paidAt });
  }

  return {
    reference: data.reference,
    trackingId: data.trackingId,
    itemName: data.item?.name ?? "Your order",
    item: {
      description: data.item?.description,
      quantity: data.item?.quantity,
      unitPrice: data.item?.unit_price,
      pictures: (data.item?.pictures ?? [])
        .map((picture) => picture.url)
        .filter(Boolean),
    },
    buyer: {
      name: data.client_name,
      email: data.client_email,
      phone: data.client_phone,
    },
    vendorName: data.businessName,
    amount: data.amount,
    orderedAt: data.createdAt,
    transactionDate: paidAt,
    deliveryCode: data.delivery_code,
    status,
    events: events.sort(byTime),
    dispute: data.dispute
      ? {
          reference:
            data.dispute.reference ??
            (data.dispute.id
              ? `DP-${data.dispute.id.slice(-6).toUpperCase()}`
              : "—"),
          reason: humanize(data.dispute.reason),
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

/** POST /delivery/confirm response -> what the confirm page shows. */
export function toConfirmDeliveryResult(
  res: ConfirmDeliveryApiResponse,
): ConfirmDeliveryResult {
  return { message: res.message, amount: res.data.amount };
}

/**
 * Marks the order the buyer has open as released, so the tracking page
 * updates without fetching again (the verification code is single-use).
 */
export function applyDeliveryConfirmedToOrder(
  order: TrackedOrder,
  confirmedAt: string = new Date().toISOString(),
): TrackedOrder {
  const hasReleased = order.events.some((e) => e.type === "payment_released");
  const events = hasReleased
    ? order.events
    : [...order.events, { type: "payment_released" as const, occurredAt: confirmedAt }];

  return { ...order, status: "released", events: [...events].sort(byTime) };
<<<<<<< HEAD
}
=======
}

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
>>>>>>> 28c653eabd517781166860376d958b0fc218e52b
