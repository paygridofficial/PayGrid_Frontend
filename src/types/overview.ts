/**
 * Internal status keys. Vendor-facing labels live in `config/orderStatus.ts`,
 * so wording can change without touching logic. Note: vendors never see the
 * word "held" (confirmed wording rule, 2026-12-05).
 */
export type OrderStatus =
  | "awaiting_payment"
  | "paid"
  | "shipped"
  | "delivered"
  | "released"
  | "disputed"
  | "refunded"
  | "cancelled"
  | "expired";

export type VerificationState = "unverified" | "pending" | "verified";

export interface OverviewOrder {
  id: string;
  buyerName: string;
  item: string;
  /** Naira, whole number for now. Units are an open decision (naira vs kobo). */
  amount: number;
  status: OrderStatus;
  /**
   * ISO date-time with offset. Meaning depends on status:
   * shipped/delivered = scheduled payout date, released = date paid out.
   */
  payoutDate?: string;
}

export interface OverviewData {
  businessName: string;
  verification: VerificationState;
  /** Paid by buyers, not yet paid out. Shown to vendors as "Pending payout". */
  pendingPayoutTotal: number;
  paidOut30d: number;
  awaitingPaymentTotal: number;
  nextPayout?: { amount: number; date: string };
  /** Orders that are paid and waiting for the vendor to mark them shipped. */
  toShipCount: number;
  openDisputes: { count: number; respondBy?: string };
  recentOrders: OverviewOrder[];
}
