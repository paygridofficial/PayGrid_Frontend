import type { OrderStatus } from "@/types/overview";

export type StatusTone = "success" | "warning" | "error" | "neutral";

export interface OrderStatusConfig {
  label: string;
  shortLabel: string;
  description: string;
  tone: StatusTone;
}

export const ORDER_STATUS_CONFIG: Record<OrderStatus, OrderStatusConfig> = {
  awaiting_payment: {
    label: "Awaiting payment",
    shortLabel: "Pending pay",
    description: "Buyer has not completed payment yet.",
    tone: "warning",
  },
  paid: {
    label: "Paid · Ready to ship",
    shortLabel: "Paid",
    description: "Payment received. Ship the item to start payout.",
    tone: "success",
  },
  shipped: {
    label: "Shipped",
    shortLabel: "Shipped",
    description: "Marked in transit to the buyer.",
    tone: "neutral",
  },
  delivered: {
    label: "Delivered",
    shortLabel: "Delivered",
    description: "Buyer or carrier confirmed delivery.",
    tone: "neutral",
  },
  released: {
    label: "Paid out",
    shortLabel: "Paid out",
    description: "Funds released to your balance.",
    tone: "success",
  },
  disputed: {
    label: "Disputed",
    shortLabel: "Disputed",
    description: "Order under dispute review. Action required.",
    tone: "error",
  },
  refunded: {
    label: "Refunded",
    shortLabel: "Refunded",
    description: "Funds returned to the buyer.",
    tone: "error",
  },
  cancelled: {
    label: "Cancelled",
    shortLabel: "Cancelled",
    description: "Payment request was cancelled.",
    tone: "neutral",
  },
  expired: {
    label: "Expired",
    shortLabel: "Expired",
    description: "Payment window closed before completion.",
    tone: "neutral",
  },
};

export function getOrderStatusConfig(status: OrderStatus): OrderStatusConfig {
  return ORDER_STATUS_CONFIG[status];
}
