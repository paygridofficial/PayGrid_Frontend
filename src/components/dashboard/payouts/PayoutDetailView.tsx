import Link from "next/link";
import { formatNaira } from "@/lib/format";
import type { Payout } from "@/types/payout";
import PayoutStatusBadge from "./PayoutStatusBadge";
import PayoutStatusChecker from "./PayoutStatusChecker";

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Africa/Lagos",
});

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <dt className="text-charcoal/65">{label}</dt>
      <dd
        className={`text-right font-medium text-charcoal ${mono ? "font-mono" : ""}`}
      >
        {value}
      </dd>
    </div>
  );
}

export default function PayoutDetailView({ payout }: { payout: Payout }) {
  return (
    <div className="space-y-5">
      <Link
        href="/dashboard/payouts"
        className="text-sm font-medium text-ocean-teal hover:underline"
      >
        ← All payouts
      </Link>

      <header className="space-y-1">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-heading text-2xl font-bold tabular-nums text-charcoal">
            {formatNaira(payout.amount)}
          </h1>
          <PayoutStatusBadge status={payout.status} />
        </div>
        <p className="font-mono text-sm text-charcoal/70">{payout.reference}</p>
      </header>

      {payout.status === "pending" && (
        <PayoutStatusChecker reference={payout.reference} />
      )}

      {payout.status === "failed" && (
        <div
          role="alert"
          className="rounded-xl border border-error/40 bg-error-soft px-4 py-3 text-sm text-error"
        >
          <p className="font-semibold">
            This payout failed. The full amount has been returned to your
            balance.
          </p>
          {payout.failureReason && (
            <p className="mt-1">{payout.failureReason}</p>
          )}
        </div>
      )}

      <section
        aria-labelledby="payout-amounts"
        className="rounded-2xl border border-soft-mint/50 bg-white p-5"
      >
        <h2
          id="payout-amounts"
          className="mb-3 font-heading text-base font-bold text-charcoal"
        >
          Amount
        </h2>
        <dl className="space-y-2">
          <Row label="Requested" value={formatNaira(payout.amount)} />
          <Row label="Fee" value={formatNaira(payout.fee)} />
          <Row label="You receive" value={formatNaira(payout.netAmount)} />
        </dl>
      </section>

      <section
        aria-labelledby="payout-bank"
        className="rounded-2xl border border-soft-mint/50 bg-white p-5"
      >
        <h2
          id="payout-bank"
          className="mb-3 font-heading text-base font-bold text-charcoal"
        >
          Sent to
        </h2>
        <dl className="space-y-2">
          <Row label="Bank" value={payout.bankName} />
          <Row label="Account name" value={payout.accountName} />
          <Row label="Account number" value={payout.accountMasked} mono />
        </dl>
      </section>

      <section
        aria-labelledby="payout-dates"
        className="rounded-2xl border border-soft-mint/50 bg-white p-5"
      >
        <h2
          id="payout-dates"
          className="mb-3 font-heading text-base font-bold text-charcoal"
        >
          Dates
        </h2>
        <dl className="space-y-2">
          <Row
            label="Requested"
            value={dateFormat.format(new Date(payout.createdAt))}
          />
          {payout.paidAt && (
            <Row
              label="Paid out"
              value={dateFormat.format(new Date(payout.paidAt))}
            />
          )}
        </dl>
      </section>
    </div>
  );
}
