export interface OrderLookupValues {
  referenceCode: string;
}

export interface OrderTrackingErrors {
  referenceCode?: string;
}

/** What a buyer sees. Unknown values from the API fall back safely in the mapper. */
export type TrackedOrderStatus =
  | "held"
  | "shipped"
  | "delivered"
  | "released"
  | "disputed"
  | "refunded";

export type TrackingEventType =
  | "payment_verified"
  | "payment_held"
  | "shipped"
  | "delivered"
  | "payment_released"
  | "dispute_submitted"
  | "dispute_resolved"
  | "refunded";

export type TrackingEvent = {
  type: TrackingEventType;
  occurredAt: string; // ISO date-time
};

export type TrackedDisputeResolution = {
  outcomeLabel: string; // e.g. "Split"
  refundAmount: number; // whole naira
  reason: string;
  resolvedAt: string; // ISO date-time
};

export type TrackedDispute = {
  reference: string;
  reason: string;
  statusLabel: string; // e.g. "Awaiting Vendor"
  description?: string;
  respondBy?: string; // ISO date-time: when the vendor must reply by
  createdAt?: string; // ISO date-time
  resolution?: TrackedDisputeResolution;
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

// POST /disputes (multipart/form-data, public route)
export type CreateDisputeInput = {
  reference: string; // the order's transaction reference (PG-...)
  email: string; // the email used at payment
  phone: string;
  reason: string;
  description: string;
  photos: File[]; // up to 5, JPG/PNG/WebP, 5 MB each
};

export type DisputeApiResponse = {
  status: boolean;
  message: string;
  data: {
    id: string;
    reference: string;
    status: string;
    reason: string;
    description: string;
    evidence?: string[];
    respondBy: string;
    createdAt: string;
    resolution?: {
      outcome: string;
      refundAmount: number;
      reason: string;
      resolvedAt: string;
      moneyMovement: string;
    };
  };
};

export type CreateDisputeResult = {
  message: string;
  dispute: TrackedDispute;
};