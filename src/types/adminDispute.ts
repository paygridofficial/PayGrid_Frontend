export type DisputeStatus = "awaiting_vendor" | "under_review" | "resolved";
export type DisputeOutcome = "release" | "refund" | "split";
export type DisputeSortBy = "createdAt" | "updatedAt" | "status" | "respondBy";
export type SortOrder = "asc" | "desc";

export interface DisputeOrder {
  reference: string;
  trackingId?: string;
  amount: number;
  currency?: string;
  client_name?: string;
  client_email?: string;
  client_phone?: string;
  item?: Record<string, unknown>;
  transactionStatus?: string;
  refundedAmount?: number;
}

export interface DisputeVendorResponse {
  message: string;
  evidence?: string[];
  respondedAt: string;
}

export interface DisputeResolution {
  outcome: DisputeOutcome;
  refundAmount?: number;
  reason?: string;
  resolvedAt: string;
  moneyMovement?: string;
}

export interface DisputeEvent {
  type: string;
  at: string;
  by: string;
  actorId?: string;
}

export interface AdminDispute {
  id: string;
  reference: string;
  order: DisputeOrder;
  status: DisputeStatus;
  reason: string;
  description: string;
  evidence: string[];
  vendorResponse?: DisputeVendorResponse | null;
  respondBy?: string;
  resolution?: DisputeResolution | null;
  createdAt: string;
  phone?: string;
  events: DisputeEvent[];
}

export interface PageMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface AdminDisputesQuery {
  page?: number;
  limit?: number;
  status?: DisputeStatus | "all";
  sortBy?: DisputeSortBy;
  order?: SortOrder;
}

export interface AdminDisputesResult {
  items: AdminDispute[];
  meta: PageMeta;
}

export interface ResolveDisputeInput {
  id: string;
  outcome: DisputeOutcome;
  /** Only sent for "split". Must be more than 0 and less than the order amount. */
  refundAmount?: number;
  reason: string;
}
