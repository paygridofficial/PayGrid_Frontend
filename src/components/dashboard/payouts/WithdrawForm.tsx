"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { formatNaira } from "@/lib/format";
import { getApiErrorMessage } from "@/lib/errors";
import { validateWithdrawal } from "@/validation/payout";
import { useCreatePayoutMutation } from "@/store/api/payoutsApi";
import type { Payout } from "@/types/payout";
import WithdrawResult from "./WithdrawResult";

export default function WithdrawForm({
  available,
  onDone,
}: {
  available: number;
  onDone: () => void;
}) {
  const [createPayout, { isLoading }] = useCreatePayoutMutation();
  const [amount, setAmount] = useState("");
  const [stage, setStage] = useState<"edit" | "confirm">("edit");
  const [error, setError] = useState<string | undefined>();
  const [created, setCreated] = useState<Payout | null>(null);

  // Step 3: the result, which follows the payout until it settles.
  if (created) {
    return <WithdrawResult payout={created} onDone={onDone} />;
  }

  const handleContinue = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const problem = validateWithdrawal(amount, available);
    setError(problem);
    if (!problem) setStage("confirm");
  };

  const handleConfirm = async () => {
    setError(undefined);
    try {
      // A money-moving request: the button is locked while it runs.
      setCreated(await createPayout({ amount: Number(amount) }).unwrap());
    } catch (err) {
      setError(
        getApiErrorMessage(
          err,
          "We couldn't start your withdrawal. Please try again.",
        ),
      );
      setStage("edit");
    }
  };

  // Step 2: confirm.
  if (stage === "confirm") {
    return (
      <div className="space-y-4">
        <p className="text-sm text-charcoal">
          Withdraw{" "}
          <span className="font-bold">{formatNaira(Number(amount))}</span> to
          your verified bank account? A fee may apply, and you will see it once
          the withdrawal starts.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={handleConfirm}
            loading={isLoading}
            loadingText="Sending…"
          >
            Confirm withdrawal
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => setStage("edit")}
            disabled={isLoading}
          >
            Back
          </Button>
        </div>
      </div>
    );
  }

  // Step 1: the amount.
  return (
    <form onSubmit={handleContinue} noValidate className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-error/40 bg-error-soft px-4 py-2.5 text-xs font-medium text-error"
        >
          {error}
        </div>
      )}
      <Input
        id="withdraw-amount"
        name="amount"
        label="Amount (₦)"
        inputMode="numeric"
        value={amount}
        hint={`Available: ${formatNaira(available)}`}
        onChange={(e) => {
          setAmount(e.target.value.replace(/\D/g, ""));
          setError(undefined);
        }}
        placeholder="10000"
      />
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button type="submit" variant="primary" size="md">
          Continue
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={() => setAmount(String(available))}
        >
          Withdraw all
        </Button>
      </div>
    </form>
  );
}
