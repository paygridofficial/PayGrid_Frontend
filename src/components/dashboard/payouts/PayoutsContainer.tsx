"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldAlert, Wallet } from "lucide-react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { PAYOUT_FILTERS } from "@/config/payout";
import { formatNaira } from "@/lib/format";
import { useAppSelector } from "@/store/hooks/useSelector";
import { useGetOverviewQuery } from "@/store/api/overviewApi";
import { useGetPayoutsQuery } from "@/store/api/payoutsApi";
import PayoutsView from "./PayoutView";
import WithdrawForm from "./WithdrawForm";

export default function PayoutsContainer() {
  const sessionStatus = useAppSelector((state) => state.session.status);

  const sessionWallet = useAppSelector((state) => state.session.wallet);

  const authed = sessionStatus === "authenticated";

  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState<string | undefined>(undefined);
  const [withdrawOpen, setWithdrawOpen] = useState(false);

  const { data: overview } = useGetOverviewQuery(undefined, {
    skip: !authed,
  });

  const overviewWallet = overview?.overview.wallet;

  const wallet = overviewWallet ?? sessionWallet;

  const kycDone = wallet?.kycStatus === true;

  const canWithdraw = Boolean(wallet) && kycDone && (wallet?.balance ?? 0) > 0;

  const { data, isError, refetch } = useGetPayoutsQuery(
    { page, limit: 10, status: filter },
    { skip: !authed },
  );

  return (
    <div className="space-y-8">
      <section
        aria-label="Balance"
        className="rounded-2xl border border-soft-mint/65 bg-warm-ivory p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-soft-mint/60 bg-pale-sage/75 text-ocean-teal">
              <Wallet className="h-5 w-5" />
            </span>

            <div>
              <p className="font-mono text-[11px] font-semibold tracking-wider text-charcoal/65 uppercase">
                Available to withdraw
              </p>

              <p className="mt-1 font-mono text-3xl font-bold text-deep-teal tabular-nums">
                {wallet ? formatNaira(wallet.balance) : "—"}
              </p>

              {wallet && wallet.pendingBalance > 0 && (
                <p className="mt-1 font-mono text-xs text-charcoal/65 tabular-nums">
                  {formatNaira(wallet.pendingBalance)} pending payout
                </p>
              )}
            </div>
          </div>

          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => setWithdrawOpen(true)}
            disabled={!canWithdraw}
            className="w-full sm:w-auto"
          >
            Withdraw
          </Button>
        </div>

        {wallet && !kycDone && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-soft-mint/55 bg-pale-sage/45 px-4 py-3 text-sm text-charcoal/80">
            <span className="inline-flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0 text-ocean-teal" />
              Verify your identity to withdraw.
            </span>
            <Link
              href="/dashboard/verification"
              className="shrink-0 font-semibold text-ocean-teal hover:text-deep-teal hover:underline"
            >
              Verify now
            </Link>
          </div>
        )}
      </section>

      <section aria-labelledby="payout-history" className="space-y-4">
        <h2
          id="payout-history"
          className="font-heading text-lg font-bold tracking-tight text-deep-teal"
        >
          Payout history
        </h2>

        <div
          role="group"
          aria-label="Filter payouts"
          className="flex flex-wrap gap-2"
        >
          {PAYOUT_FILTERS.map((f) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => {
                setFilter(f.value);
                setPage(1);
              }}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                filter === f.value
                  ? "border-deep-teal bg-deep-teal text-warm-ivory"
                  : "border-soft-mint/65 bg-warm-ivory text-charcoal hover:border-ocean-teal hover:bg-pale-sage/45"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {isError ? (
          <div
            role="alert"
            className="rounded-2xl border border-error/30 bg-error-soft p-4 text-sm text-error"
          >
            We couldn&apos;t load your payouts.{" "}
            <button
              type="button"
              onClick={() => refetch()}
              className="font-semibold underline"
            >
              Try again
            </button>
          </div>
        ) : !data ? (
          <div role="status" aria-busy="true" className="space-y-3">
            <span className="sr-only">Loading payouts</span>

            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-2xl border border-soft-mint/50 bg-warm-ivory"
              />
            ))}
          </div>
        ) : (
          <PayoutsView
            payouts={data.payouts}
            meta={data.meta}
            onPageChange={setPage}
          />
        )}
      </section>

      <Modal
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
        title="Withdraw money"
      >
        {wallet && (
          <WithdrawForm
            available={wallet.balance}
            onDone={() => setWithdrawOpen(false)}
          />
        )}
      </Modal>
    </div>
  );
}
