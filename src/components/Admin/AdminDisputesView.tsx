import Link from "next/link";
import { ChevronLeft, ChevronRight, ShieldAlert } from "lucide-react";
import { formatDateTime, formatNaira, formatShortDate } from "@/lib/format";
import { reasonLabel } from "@/config/adminDispute";
import type { AdminDispute, PageMeta } from "@/types/adminDispute";
import DisputeStatusBadge from "./DisputeStatusBadge";

const buyerName = (d: AdminDispute) => d.order?.client_name || "Unknown buyer";
const buyerPhone = (d: AdminDispute) =>
  d.phone || d.order?.client_phone || "No phone";

export default function AdminDisputesView({
  items,
  meta,
  onPageChange,
  isFetching,
}: {
  items: AdminDispute[];
  meta: PageMeta;
  onPageChange: (page: number) => void;
  isFetching: boolean;
}) {
  if (items.length === 0) {
    return (
      <div className="w-full rounded-2xl border border-dashed border-soft-mint/60 bg-warm-ivory px-6 py-12 text-center">
        <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-pale-sage text-ocean-teal">
          <ShieldAlert aria-hidden="true" className="h-5 w-5" />
        </div>
        <h2 className="font-heading text-lg font-bold text-charcoal">
          No disputes found
        </h2>
        <p className="mx-auto mt-1 max-w-sm text-sm text-charcoal/70">
          There is nothing here for this filter. Try another status.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`space-y-4 transition-opacity ${isFetching ? "opacity-60" : ""}`}
      aria-busy={isFetching}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-soft-mint/50 bg-warm-ivory px-4 py-3 text-xs sm:px-5 sm:text-sm">
        <div>
          <span className="text-charcoal/65">Total disputes: </span>
          <span className="font-mono font-bold tabular-nums text-charcoal">
            {meta.total}
          </span>
        </div>
        <div>
          <span className="text-charcoal/65">Page </span>
          <span className="font-mono font-bold tabular-nums text-ocean-teal">
            {meta.page} of {Math.max(meta.totalPages, 1)}
          </span>
        </div>
      </div>

      {/* Phones: ledger cards */}
      <ul className="space-y-3 md:hidden">
        {items.map((d) => (
          <li
            key={d.id}
            className="rounded-2xl border border-soft-mint/50 bg-warm-ivory p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-mono text-sm font-bold text-charcoal">
                  {d.reference}
                </p>
                <p className="mt-0.5 text-xs text-charcoal/65">
                  {reasonLabel(d.reason)}
                </p>
              </div>
              <DisputeStatusBadge status={d.status} />
            </div>

            <div className="mt-3 space-y-1 border-t border-soft-mint/35 pt-3 text-xs text-charcoal/75">
              <p className="font-semibold text-charcoal">{buyerName(d)}</p>
              <p className="font-mono">{buyerPhone(d)}</p>
            </div>

            <div className="mt-3 flex items-baseline justify-between border-t border-soft-mint/35 pt-3">
              <span className="font-mono text-[11px] text-charcoal/60">
                Raised {formatShortDate(d.createdAt)}
              </span>
              <span className="font-mono text-base font-bold tabular-nums text-charcoal">
                {formatNaira(d.order?.amount ?? 0)}
              </span>
            </div>

            <Link
              href={`/admin/disputes/${encodeURIComponent(d.id)}`}
              className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-soft-mint/60 bg-pale-sage px-3 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-soft-mint/35"
            >
              Review dispute
            </Link>
          </li>
        ))}
      </ul>

      {/* Tablet and desktop: ledger table */}
      <div className="hidden overflow-x-auto rounded-lg border border-soft-mint/50 bg-warm-ivory md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">All disputes</caption>
          <thead className="border-b border-soft-mint/45 bg-pale-sage font-mono text-[11px] font-semibold tracking-wider text-charcoal/80 uppercase">
            <tr>
              <th scope="col" className="px-4 py-3.5">Reference</th>
              <th scope="col" className="px-4 py-3.5">Buyer</th>
              <th scope="col" className="px-4 py-3.5">Amount</th>
              <th scope="col" className="px-4 py-3.5">Reason</th>
              <th scope="col" className="px-4 py-3.5">Status</th>
              <th scope="col" className="px-4 py-3.5">Respond by</th>
              <th scope="col" className="px-4 py-3.5">Raised</th>
              <th scope="col" className="px-4 py-3.5 text-right">
                <span className="sr-only">Action</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-soft-mint/35">
            {items.map((d) => (
              <tr key={d.id} className="transition-colors hover:bg-pale-sage/55">
                <td className="px-4 py-3.5 font-mono text-xs font-semibold text-charcoal">
                  {d.reference}
                </td>
                <td className="px-4 py-3.5">
                  <p className="text-sm font-semibold text-charcoal">
                    {buyerName(d)}
                  </p>
                  <p className="font-mono text-xs text-charcoal/65">
                    {buyerPhone(d)}
                  </p>
                </td>
                <td className="px-4 py-3.5 font-mono text-sm font-bold tabular-nums text-charcoal">
                  {formatNaira(d.order?.amount ?? 0)}
                </td>
                <td className="px-4 py-3.5 text-xs text-charcoal/75">
                  {reasonLabel(d.reason)}
                </td>
                <td className="px-4 py-3.5">
                  <DisputeStatusBadge status={d.status} />
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-charcoal/70">
                  {d.respondBy ? formatDateTime(d.respondBy) : "—"}
                </td>
                <td className="px-4 py-3.5 font-mono text-xs text-charcoal/70">
                  {formatShortDate(d.createdAt)}
                </td>
                <td className="px-4 py-3.5 text-right">
                  <Link
                    href={`/admin/disputes/${encodeURIComponent(d.id)}`}
                    aria-label={`Review dispute ${d.reference}`}
                    className="inline-flex items-center gap-1 rounded-xl border border-soft-mint/60 bg-pale-sage px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:bg-soft-mint/35"
                  >
                    Review
                    <ChevronRight className="h-3.5 w-3.5 text-ocean-teal" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <nav
        aria-label="Disputes pagination"
        className="flex items-center justify-between gap-3"
      >
        <button
          type="button"
          onClick={() => onPageChange(meta.page - 1)}
          disabled={meta.page <= 1 || isFetching}
          className="inline-flex items-center gap-1.5 rounded-xl border border-soft-mint/60 bg-pale-sage px-3.5 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-soft-mint/35 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous
        </button>
        <span className="font-mono text-xs text-charcoal/65">
          Page {meta.page} of {Math.max(meta.totalPages, 1)}
        </span>
        <button
          type="button"
          onClick={() => onPageChange(meta.page + 1)}
          disabled={meta.page >= meta.totalPages || isFetching}
          className="inline-flex items-center gap-1.5 rounded-xl border border-soft-mint/60 bg-pale-sage px-3.5 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-soft-mint/35 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </nav>
    </div>
  );
}
