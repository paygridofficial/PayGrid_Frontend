import type { ApiPayout, Payout, PayoutStatus } from "@/types/payout";

// PLACEHOLDER VALUES: only "pending" has been seen. Replace with the
// statuses the backend really sends. Anything unrecognised is treated as
// "pending", so the app never claims money was paid out when it is not sure.
const PAID = ["successful", "success", "paid", "completed"];
const FAILED = ["failed", "declined", "reversed", "rejected"];

export function toPayoutStatus(raw: string | undefined | null): PayoutStatus {
  const value = (raw ?? "").trim().toLowerCase();
  if (PAID.includes(value)) return "paid";
  if (FAILED.includes(value)) return "failed";
  return "pending";
}

export function maskAccount(accountNumber: string): string {
  const last4 = accountNumber.replace(/\D/g, "").slice(-4);
  return last4 ? `••••${last4}` : "••••";
}

export function toPayout(api: ApiPayout): Payout {
  const status = toPayoutStatus(api.status);
  return {
    id: api._id,
    reference: api.reference,
    amount: api.amount,
    fee: api.fee,
    netAmount: api.netAmount,
    status,
    // The backend sends these even while a payout is still pending, so they
    // only count once the status says so.
    failureReason: status === "failed" ? (api.failureReason ?? null) : null,
    bankName: api.bank.bank_name,
    accountName: api.bank.account_name,
    accountMasked: maskAccount(api.bank.account_number),
    paidAt: status === "paid" ? (api.paidAt ?? null) : null,
    createdAt: api.createdAt,
  };
}
