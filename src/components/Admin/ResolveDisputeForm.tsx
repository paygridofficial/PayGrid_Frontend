"use client";

import { useState } from "react";
import { TriangleAlert } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { OUTCOME_OPTIONS } from "@/config/adminDispute";
import { formatNaira } from "@/lib/format";
import { getApiErrorMessage } from "@/lib/errors";
import { useResolveDisputeMutation } from "@/store/api/adminDisputesApi";
import type { AdminDispute, DisputeOutcome } from "@/types/adminDispute";
import {
  REASON_MAX_LENGTH,
  validateResolveForm,
  type ResolveErrors,
  type ResolveFormValues,
} from "@/validation/resolveDispute";

export default function ResolveDisputeForm({
  dispute,
  onCancel,
  onResolved,
}: {
  dispute: AdminDispute;
  onCancel: () => void;
  onResolved: (message: string) => void;
}) {
  const [resolve, { isLoading }] = useResolveDisputeMutation();
  const [values, setValues] = useState<ResolveFormValues>({
    outcome: "",
    refundAmount: "",
    reason: "",
  });
  const [errors, setErrors] = useState<ResolveErrors>({});

  const orderAmount = dispute.order?.amount ?? 0;

  const update = <K extends keyof ResolveFormValues>(
    key: K,
    value: ResolveFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined, form: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors = validateResolveForm(values, orderAmount);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      const res = await resolve({
        id: dispute.id,
        outcome: values.outcome as DisputeOutcome,
        refundAmount:
          values.outcome === "split" ? Number(values.refundAmount) : undefined,
        reason: values.reason.trim(),
      }).unwrap();
      onResolved(res.message);
    } catch (err) {
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't resolve this dispute. Please try again.",
        ),
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <p className="text-sm text-charcoal/70">
        Dispute <span className="font-mono font-semibold">{dispute.reference}</span>{" "}
        · order total{" "}
        <span className="font-mono font-semibold">{formatNaira(orderAmount)}</span>
      </p>

      <fieldset className="space-y-2" disabled={isLoading}>
        <legend className="mb-2 text-sm font-medium text-charcoal">Outcome</legend>
        {OUTCOME_OPTIONS.map((option) => {
          const checked = values.outcome === option.value;
          return (
            <label
              key={option.value}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                checked
                  ? "border-ocean-teal bg-pale-sage"
                  : "border-soft-mint/50 bg-warm-ivory hover:bg-pale-sage/50"
              }`}
            >
              <input
                type="radio"
                name="outcome"
                value={option.value}
                checked={checked}
                onChange={() => update("outcome", option.value)}
                className="mt-1 h-4 w-4 accent-ocean-teal"
              />
              <span>
                <span className="block text-sm font-semibold text-charcoal">
                  {option.label}
                </span>
                <span className="block text-xs leading-relaxed text-charcoal/70">
                  {option.description}
                </span>
              </span>
            </label>
          );
        })}
        {errors.outcome ? (
          <p className="text-xs font-medium text-error">{errors.outcome}</p>
        ) : null}
      </fieldset>

      {values.outcome === "split" && (
        <Input
          id="refund-amount"
          name="refundAmount"
          type="number"
          inputMode="decimal"
          min={1}
          label="Refund amount (₦)"
          disabled={isLoading}
          value={values.refundAmount}
          error={errors.refundAmount}
          hint={`Between ₦1 and ${formatNaira(Math.max(orderAmount - 1, 0))}`}
          onChange={(e) => update("refundAmount", e.target.value)}
          placeholder="e.g. 20000"
        />
      )}

      <div>
        <label htmlFor="resolve-reason" className="block text-sm font-medium text-charcoal">
          Reason for your decision
        </label>
        <textarea
          id="resolve-reason"
          rows={4}
          maxLength={REASON_MAX_LENGTH}
          disabled={isLoading}
          value={values.reason}
          onChange={(e) => update("reason", e.target.value)}
          aria-invalid={Boolean(errors.reason)}
          placeholder="Explain what you found. The buyer and the vendor will both see this."
          className={`mt-1.5 w-full rounded-lg border px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 transition-all focus:outline-none focus:ring-2 disabled:opacity-60 ${
            errors.reason
              ? "border-error bg-error-soft/35 focus:border-error focus:ring-error/25"
              : "border-soft-mint/60 bg-warm-ivory focus:border-ocean-teal focus:ring-soft-mint/35"
          }`}
        />
        {errors.reason ? (
          <p className="mt-1.5 text-xs font-medium text-error">{errors.reason}</p>
        ) : null}
      </div>

      <div className="flex gap-3 rounded-xl border border-warning/25 bg-warning-soft p-3.5 text-xs leading-relaxed text-warning">
        <TriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          PayGrid&apos;s decision is final and cannot be changed. The buyer and
          the vendor will both be emailed. Money movement is simulated.
        </p>
      </div>

      {errors.form ? (
        <p role="alert" className="rounded-xl border border-error/40 bg-error-soft p-3 text-sm text-error">
          {errors.form}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button type="button" variant="secondary" size="md" onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button type="submit" size="md" loading={isLoading} loadingText="Saving decision...">
          Confirm decision
        </Button>
      </div>
    </form>
  );
}
