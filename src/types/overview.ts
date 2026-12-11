export type WalletStatus = "active" | "inactive" | "suspended";

export type DisputeStatus =
  "awaiting_vendor" | "awaiting_buyer" | "resolved" | "rejected";

export type TransactionStatus = "successful" | "failed" | "pending";

export type VerificationState = "unverified" | "pending" | "verified";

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

export interface OverviewOrder {
  id: string;
  buyerName: string;
  item: string;
  amount: number;
  status: OrderStatus;
  payoutDate?: string;
}

export interface OverviewWallet {
  _id: string;
  businessId: string;
  balance: number;
  pendingBalance: number;
  kycStatus: boolean;
  currency: string;
  walletStatus: WalletStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OverviewDispute {
  _id: string;
  reference: string;
  reason: string;
  status: DisputeStatus;
  respondBy?: string;
  createdAt: string;
}

export interface OverviewTransaction {
  _id: string;
  reference: string;
  client_name: string;
  client_email: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  transactionStatus: OrderStatus;
  refundedAmount: number;
  createdAt: string;
}

export interface OverviewData {
  wallet: OverviewWallet;

  dispute: {
    items: OverviewDispute[];
    total: number;
  };

  transaction: {
    items: OverviewTransaction[];
    total: number;
  };
}

export interface OverviewResponse {
  status: boolean;
  overview: OverviewData;
}
