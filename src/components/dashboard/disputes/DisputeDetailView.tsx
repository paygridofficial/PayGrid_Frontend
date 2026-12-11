import Link from "next/link";
import { OUTCOME_LABEL, REASON_LABEL } from "@/config/dispute";
import { formatNaira } from "@/lib/format";
import type { Dispute } from "@/types/dispute";
import DisputeReplyForm from "./DisputeReplyForm";
import DisputeStatusBadge from "./DisputeStatusBadge";

const dateFormat = new Intl.DateTimeFormat("en-NG", {
  weekday: "short",
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Africa/Lagos",
});

const card = "rounded-2xl border border-soft-mint/50 bg-white p-5";

function Photos({ urls }: { urls: string[] }) {
  if (urls.length === 0) return null;

  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {urls.map((src) => (
        <li key={src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt="Evidence photo"
            className="h-20 w-20 rounded-lg object-cover"
          />
        </li>
      ))}
    </ul>
  );
}

export default function DisputeDetailView({ dispute }: { dispute: Dispute }) {
  const resolved = dispute.status === "resolved";

  return (
    <div className="space-y-5">
      <Link
        href="/dashboard/disputes"
        className="text-sm font-medium text-ocean-teal hover:underline"
      >
        ← All disputes
      </Link>

      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-heading text-2xl font-bold text-charcoal">
            {dispute.order.reference}
          </h1>

          <DisputeStatusBadge status={dispute.status} />
        </div>

        <p className="text-sm text-charcoal/70">
          Order {dispute.order.reference} · {formatNaira(dispute.order.amount)}
        </p>

        {!resolved && (
          <p className="rounded-xl bg-pale-sage/60 px-4 py-2.5 text-sm text-charcoal/80">
            This dispute is still being reviewed.
          </p>
        )}
      </header>

      <section aria-labelledby="claim-title" className={card}>
        <h2
          id="claim-title"
          className="font-heading text-base font-bold text-charcoal"
        >
          What {dispute.order.client_name} reported
        </h2>

        <p className="mt-1 text-sm font-semibold text-deep-teal">
          {REASON_LABEL[dispute.reason] ?? dispute.reason}
        </p>

        <p className="mt-2 whitespace-pre-line text-sm text-charcoal/80">
          {dispute.description}
        </p>

        <Photos urls={dispute.evidence} />

        <p className="mt-3 text-xs text-charcoal/60">
          Reported {dateFormat.format(new Date(dispute.createdAt))}
        </p>
      </section>

      {dispute.vendorResponse ? (
        <section aria-labelledby="reply-title" className={card}>
          <h2
            id="reply-title"
            className="font-heading text-base font-bold text-charcoal"
          >
            Your reply
          </h2>

          <p className="mt-2 whitespace-pre-line text-sm text-charcoal/80">
            {dispute.vendorResponse.message}
          </p>

          <Photos urls={dispute.vendorResponse.evidence} />

          <p className="mt-3 text-xs text-charcoal/60">
            Sent{" "}
            {dateFormat.format(new Date(dispute.vendorResponse.respondedAt))}
          </p>
        </section>
      ) : dispute.status === "awaiting_vendor" ? (
        <section aria-labelledby="reply-title" className={card}>
          <h2
            id="reply-title"
            className="font-heading text-base font-bold text-charcoal"
          >
            Reply to this dispute
          </h2>

          {dispute.respondBy && (
            <p className="mb-4 mt-1 text-xs text-charcoal/65">
              Please reply by {dateFormat.format(new Date(dispute.respondBy))}.
            </p>
          )}

          <DisputeReplyForm disputeId={dispute.id} />
        </section>
      ) : null}

      {dispute.resolution && (
        <section aria-labelledby="decision-title" className={card}>
          <h2
            id="decision-title"
            className="font-heading text-base font-bold text-charcoal"
          >
            Decision
          </h2>

          <p className="mt-1 text-sm font-semibold text-deep-teal">
            {OUTCOME_LABEL[dispute.resolution.outcome] ??
              dispute.resolution.outcome}

            {dispute.resolution.outcome === "split" &&
              dispute.resolution.refundAmount !== null &&
              ` · ${formatNaira(dispute.resolution.refundAmount)} to the buyer`}
          </p>

          <p className="mt-2 whitespace-pre-line text-sm text-charcoal/80">
            {dispute.resolution.reason}
          </p>

          <p className="mt-3 text-xs text-charcoal/60">
            Decided {dateFormat.format(new Date(dispute.resolution.resolvedAt))}
          </p>
        </section>
      )}
    </div>
  );
}
