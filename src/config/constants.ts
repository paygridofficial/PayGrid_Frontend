import { OrderStatus } from "@/types/overview";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PHONE_NUMBER_REGEX = /^(?:\+234|234|0)[789][01]\d{8}$/;
export const REFERENCE_CODE_REGEX = /^[A-Z]{2,5}-\d{3,10}$/;

export const VENDOR_STATUS_LABEL: Record<OrderStatus, string> = {
  awaiting_payment: "Awaiting payment",
  paid: "Paid", // was "held"
  shipped: "Shipped",
  delivered: "Delivered",
  released: "Paid out",
  disputed: "Payout paused",
  refunded: "Refunded",
  cancelled: "Cancelled",
  expired: "Expired",
};

export type StatusTone = "neutral" | "action" | "progress" | "done" | "alert";

/** "action" = the vendor has something to do (paid, so ship it). */
export const STATUS_TONE: Record<OrderStatus, StatusTone> = {
  awaiting_payment: "neutral",
  paid: "action",
  shipped: "progress",
  delivered: "progress",
  released: "done",
  disputed: "alert",
  refunded: "neutral",
  cancelled: "neutral",
  expired: "neutral",
};
