export type DisputeReason =
  "not_received" | "wrong_item" | "damaged" | "not_as_described";

export type DisputeStatus = "awaiting_vendor" | "under_review" | "resolved";

export type DisputeOutcome = "release" | "refund" | "split";

export type DisputeEvent = {
  type: string;
  at: string;
  by: string;
  actorId: string;
};

export type DisputeVendorResponse = {
  message: string;
  evidence: string[];
  respondedAt: string;
};

export type DisputeResolution = {
  outcome: DisputeOutcome;
  refundAmount: number | null;
  reason: string;
  resolvedAt: string;
  moneyMovement: string;
};

export type DisputeOrder = {
  reference: string;
  trackingId: string;
  amount: number;
  currency: string;
  client_name: string;
  client_email: string;
  client_phone: string;
  item: Record<string, unknown>;
  transactionStatus: string;
  refundedAmount: number;
};

export type Dispute = {
  id: string;
  reference: string;
  order: DisputeOrder;
  status: DisputeStatus;
  reason: DisputeReason;
  description: string;
  evidence: string[];
  vendorResponse: DisputeVendorResponse | null;
  respondBy: string | null;
  resolution: DisputeResolution | null;
  createdAt: string;
  phone: string;
  events: DisputeEvent[];
};

export type DisputesApiResponse = {
  status: boolean;
  data: Dispute[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type DisputeApiResponse = {
  status: boolean;
  data: Dispute;
};

export type ReplyToDisputeInput = {
  id: string;
  message: string;
  evidence: File[];
};
