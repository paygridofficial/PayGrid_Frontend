export type ApiPayout = {
  _id: string;
  reference: string;
  amount: number;
  fee: number;
  netAmount: number;
  currency: string;
  status: string;
  gatewayStatus: string;
  failureReason?: string | null;
  narration?: string;
  bank: {
    bank_name: string;
    bank_code: string;
    account_name: string;
    account_number: string;
  };
  paidAt?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ApiPayoutsResponse = {
  status: boolean;
  data: ApiPayout[];
  meta: { page: number; limit: number; total: number; totalPages: number };
};

export type ApiPayoutResponse = { status: boolean; data: ApiPayout };

export type PayoutStatus = "pending" | "paid" | "failed";

export type Payout = {
  id: string;
  reference: string;
  amount: number;
  fee: number;
  netAmount: number;
  status: PayoutStatus;
  failureReason: string | null; // only set when the payout failed
  bankName: string;
  accountName: string;
  accountMasked: string; // the full account number never leaves the mapper
  paidAt: string | null; // only set when the payout was paid out
  createdAt: string;
};

export type PayoutsMeta = ApiPayoutsResponse["meta"];
export type PayoutsPage = { payouts: Payout[]; meta: PayoutsMeta };
export type PayoutsQuery = { page?: number; limit?: number; status?: string };
export type CreatePayoutInput = { amount: number };
