import Link from "next/link";
import { REASON_LABEL } from "@/config/dispute";
import { formatNaira } from "@/lib/format";
import type { Dispute } from "@/types/dispute";
import DisputeStatusBadge from "./DisputeStatusBadge";
import { ShieldCheck } from "lucide-react";

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Africa/Lagos",
});

export default function DisputesView({ disputes }: { disputes: Dispute[] }) {
  if (disputes.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-soft-mint/75 bg-warm-ivory p-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-soft-mint/65 bg-pale-sage/65 text-ocean-teal">
          <ShieldCheck className="h-5 w-5" />
        </div>

        <h2 className="mt-3 font-heading text-lg font-bold text-deep-teal">
          No disputes
        </h2>

        <p className="mx-auto mt-1 max-w-sm text-sm text-charcoal/70">
          If a buyer reports a problem with an order, it will appear here and
          you will be asked to reply.
        </p>
      </div>
    );
  }

  const needsReply = disputes.filter(
    (d) => d.status === "awaiting_vendor",
  ).length;

  return (
    <div className="space-y-4">
      {needsReply > 0 && (
        <p
          role="status"
          className="rounded-xl border border-warning/30 bg-warning-soft px-4 py-2.5 text-sm font-medium text-warning"
        >
          {needsReply === 1
            ? "1 dispute needs your reply."
            : `${needsReply} disputes need your reply.`}
        </p>
      )}

      <ul className="space-y-3">
        {disputes.map((d) => (
          <li key={d.id}>
            <Link
              href={`/dashboard/disputes/${encodeURIComponent(d.id)}`}
              className="block rounded-xl border border-soft-mint/40 bg-white p-4 transition-colors hover:bg-pale-sage/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean-teal"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-charcoal">
                    {d.order.reference}
                  </p>

                  <p className="mt-0.5 text-xs text-charcoal/65">
                    {REASON_LABEL[d.reason] ?? d.reason}
                  </p>

                  <p className="mt-1 text-xs text-charcoal/65">
                    Buyer: {d.order.client_name}
                  </p>
                </div>

                <DisputeStatusBadge status={d.status} />
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 text-xs text-charcoal/70">
                <span className="font-semibold tabular-nums text-charcoal">
                  {formatNaira(d.order.amount)}
                </span>

                {d.status === "awaiting_vendor" && d.respondBy && (
                  <span>
                    Reply by {dateFormat.format(new Date(d.respondBy))}
                  </span>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
