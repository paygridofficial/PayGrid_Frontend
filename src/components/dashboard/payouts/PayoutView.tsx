import Link from "next/link";
import { ArrowLeft, ArrowRight, Landmark, Wallet } from "lucide-react";
import { formatNaira } from "@/lib/format";
import type { Payout, PayoutsMeta } from "@/types/payout";
import PayoutStatusBadge from "./PayoutStatusBadge";

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Africa/Lagos",
});

export default function PayoutsView({
  payouts,
  meta,
  onPageChange,
}: {
  payouts: Payout[];
  meta: PayoutsMeta;
  onPageChange: (page: number) => void;
}) {
  if (payouts.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-soft-mint/70 bg-warm-ivory p-8 text-center">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-soft-mint/60 bg-pale-sage/70 text-ocean-teal">
          <Wallet className="h-5 w-5" />
        </div>
        <h2 className="mt-3 font-heading text-lg font-bold text-deep-teal">
          No payouts here
        </h2>
        <p className="mx-auto mt-1 max-w-sm text-sm text-charcoal/70">
          When you withdraw money, each payout appears here with its status.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ul className="space-y-3">
        {payouts.map((p) => (
          <li key={p.id}>
            <Link
              href={`/dashboard/payouts/${encodeURIComponent(p.id)}`}
              className="block rounded-2xl border border-soft-mint/60 bg-warm-ivory p-4 transition-colors hover:border-ocean-teal/50 hover:bg-pale-sage/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-teal sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-xl font-bold text-deep-teal tabular-nums">
                    {formatNaira(p.amount)}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 truncate text-xs font-medium text-charcoal/75">
                    <Landmark className="h-3.5 w-3.5 shrink-0 text-ocean-teal" />
                    <span className="truncate">
                      {p.bankName} {p.accountMasked}
                    </span>
                  </p>
                </div>
                <PayoutStatusBadge status={p.status} />
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-soft-mint/40 pt-3 text-xs text-charcoal/65">
                <span className="font-mono font-medium text-charcoal/75">
                  {p.reference}
                </span>
                <span className="font-mono tabular-nums">
                  {dateFormat.format(new Date(p.createdAt))}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {meta.totalPages > 1 && (
        <nav
          aria-label="Payout pages"
          className="flex items-center justify-between gap-3 rounded-2xl border border-soft-mint/60 bg-warm-ivory px-4 py-3 text-sm"
        >
          <button
            type="button"
            onClick={() => onPageChange(meta.page - 1)}
            disabled={meta.page <= 1}
            className="inline-flex items-center gap-1.5 rounded-xl border border-soft-mint/70 bg-warm-ivory px-3.5 py-1.5 font-semibold text-deep-teal transition-colors hover:border-ocean-teal hover:bg-pale-sage/45 disabled:pointer-events-none disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          <span className="font-mono text-xs font-semibold text-charcoal/75 tabular-nums">
            Page {meta.page} of {meta.totalPages}
          </span>

          <button
            type="button"
            onClick={() => onPageChange(meta.page + 1)}
            disabled={meta.page >= meta.totalPages}
            className="inline-flex items-center gap-1.5 rounded-xl border border-soft-mint/70 bg-warm-ivory px-3.5 py-1.5 font-semibold text-deep-teal transition-colors hover:border-ocean-teal hover:bg-pale-sage/45 disabled:pointer-events-none disabled:opacity-40"
          >
            Next
            <ArrowRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
