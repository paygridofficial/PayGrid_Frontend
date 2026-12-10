export interface OrderLookupValues {
  referenceCode: string;
}

export interface OrderTrackingErrors {
  referenceCode?: string;
}

/** What a buyer sees. Unknown values from the API fall back safely in the mapper. */

export type TrackingEvent = {
  type: TrackingEventType;
  occurredAt: string; // ISO date-time
};

export type TrackedDispute = {
  reference: string;
  reason: string;
  statusLabel: string; // e.g. "Under Review"
};

export type TrackedOrder = {
  reference: string;
  itemName: string;
  vendorName: string;
  amount: number; // whole naira, same as the rest of the app
  transactionDate: string; // ISO date-time
  status: TrackedOrderStatus;
  events: TrackingEvent[];
  dispute?: TrackedDispute;
};

/* ---- API shapes ---- */

// Step 1: POST /transactions/track (emails a code to the email used at payment)
export type TrackOrderInput = { trackingId: string };

// Step 2: POST /transactions/verify (returns the order; the code is then used up)
export type VerifyTrackedOrderInput = { email: string; otp: string };

// ASSUMED response shape: confirm against a real response and adjust.
export type TrackedOrderApiResponse = {
  status: boolean;
  message: string;
  data: {
    reference: string;
    itemName: string;
    vendorName: string;
    amount: number;
    transactionDate: string;
    status: string;
    events: { type: string; occurredAt: string }[];
    dispute?: { reference: string; reason: string; status: string };
  };
};
export type TrackedOrderStatus =
  "paid" | "shipped" | "delivered" | "released" | "disputed" | "refunded";

export type TrackingEventType =
  | "payment_verified"
  // | "payment_held"
  | "shipped"
  | "delivered"
  | "payment_released"
  | "dispute_submitted"
  | "dispute_resolved"
  | "refunded";

export interface Order {
  _id: string;
  orderReference: string;
  customer: {
    name: string;
    email: string;
  };
  amount: number;
  paymentStatus: "pending" | "paid" | "failed" | "disputed";
  expectedDeliveryDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrdersResponse {
  message: string;
  data: Order[];
}

export interface OrderResponse {
  message: string;
  data: Order;
}
