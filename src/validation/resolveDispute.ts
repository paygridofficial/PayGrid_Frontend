import type { DisputeOutcome } from "@/types/adminDispute";

export interface ResolveFormValues {
  outcome: DisputeOutcome | "";
  refundAmount: string;
  reason: string;
}

export interface ResolveErrors {
  outcome?: string;
  refundAmount?: string;
  reason?: string;
  form?: string;
}

export const REASON_MAX_LENGTH = 500;

export function validateResolveForm(
  values: ResolveFormValues,
  orderAmount: number,
): ResolveErrors {
  const errors: ResolveErrors = {};

  if (!values.outcome) errors.outcome = "Choose an outcome.";

  if (values.outcome === "split") {
    const amount = Number(values.refundAmount);
    if (!values.refundAmount.trim() || !Number.isFinite(amount)) {
      errors.refundAmount = "Enter the refund amount.";
    } else if (amount <= 0) {
      errors.refundAmount = "The refund must be more than 0.";
    } else if (amount >= orderAmount) {
      errors.refundAmount =
        "The refund must be less than the order amount. Use a full refund instead.";
    }
  }

  const reason = values.reason.trim();
  if (!reason) errors.reason = "Explain your decision. Both parties will see it.";
  else if (reason.length > REASON_MAX_LENGTH)
    errors.reason = `Keep this under ${REASON_MAX_LENGTH} characters.`;

  return errors;
}
