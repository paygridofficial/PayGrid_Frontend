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

export type TrackedItem = {
  description?: string;
  quantity?: number;
  unitPrice?: number; // whole naira
  pictures: string[]; // image URLs
};

export type TrackedBuyer = {
  name?: string;
  email?: string;
  phone?: string;
};

export type TrackedOrder = {
  reference: string;
  trackingId?: string;
  itemName: string;
  item?: TrackedItem;
  buyer?: TrackedBuyer;
  vendorName?: string; // the API does not always send it
  amount: number; // whole naira, same as the rest of the app
  orderedAt?: string; // ISO date-time: when the order was placed
  transactionDate: string; // ISO date-time: when payment was made
  deliveryCode?: string;
  status: TrackedOrderStatus;
  events: TrackingEvent[];
  dispute?: TrackedDispute;
};

/* ---- API shapes ---- */

// Step 1: POST /transactions/track (emails a code to the email used at payment)
export type TrackOrderInput = { trackingId: string; email?: string };

// Step 2: POST /transactions/verify (returns the order; the code is then used up)
export type VerifyTrackedOrderInput = { email: string; otp: string };

// The order the API returns after the code is verified.
export type TrackedOrderApiResponse = {
  status: boolean;
  message?: string;
  data: {
    _id?: string;
    reference: string; // the order's transaction reference (PG-...)
    trackingId?: string;
    item: {
      name: string;
      description?: string;
      quantity?: number;
      unit_price?: number;
      pictures?: { url: string; public_id?: string }[];
    };
    amount: number; // whole naira
    currency?: string;
    client_name?: string;
    client_email?: string;
    client_phone?: string;
    delivery_code?: string;
    transactionStatus: string; // "paid" | "shipped" | "delivered" | ...
    createdAt: string;
    paidAt?: string;
    updatedAt?: string;
    // Only used when the API sends them
    shippedAt?: string;
    deliveredAt?: string;
    releasedAt?: string;
    disputedAt?: string;
    refundedAt?: string;
    businessName?: string;
    dispute?: {
      id?: string;
      reference?: string;
      reason: string;
      status: string;
    };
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

// POST /delivery/confirm (public route, irreversible)
export type ConfirmDeliveryInput = {
  reference: string; // the order's transaction reference (PG-...)
  delivery_code: string; // the 6 digit code emailed after payment
};

export type ConfirmDeliveryApiResponse = {
  status: boolean;
  message: string;
  data: {
    reference: string;
    transactionStatus: string; // "released"
    amount: number;
  };
};

export type ConfirmDeliveryResult = {
  message: string;
  amount: number;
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
