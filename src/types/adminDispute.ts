export type DisputeStatus = "awaiting_vendor" | "under_review" | "resolved";
export type DisputeOutcome = "release" | "refund" | "split";
export type DisputeSortBy = "createdAt" | "updatedAt" | "status" | "respondBy";
export type SortOrder = "asc" | "desc";

export interface DisputePicture {
  url: string;
  public_id?: string;
}

export interface DisputeOrderItem {
  name?: string;
  description?: string;
  quantity?: number;
  unit_price?: number;
  pictures?: DisputePicture[];
  [key: string]: unknown;
}

export interface DisputeOrder {
  _id?: string;
  reference: string;
  trackingId?: string;
  amount: number;
  currency?: string;
  client_name?: string;
  client_email?: string;
  client_phone?: string;
  item?: DisputeOrderItem;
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
  /** Not sent by the API. Filled from order.reference when the response is normalised. */
  reference: string;
  order: DisputeOrder;
  status: DisputeStatus;
  reason: string;
  description?: string;
  evidence?: string[];
  vendorResponse?: DisputeVendorResponse | null;
  respondBy?: string;
  resolution?: DisputeResolution | null;
  createdAt: string;
  phone?: string;
  events?: DisputeEvent[];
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

/** The dispute exactly as the API sends it (before normalising). */
export type RawAdminDispute = Omit<AdminDispute, "id" | "reference"> & {
  id?: string;
  _id?: string;
  reference?: string;
};