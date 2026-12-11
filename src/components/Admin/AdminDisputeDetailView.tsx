"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Gavel,
  Mail,
  Phone,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import Toast from "@/components/ui/Toast";
import { formatDateTime, formatNaira } from "@/lib/format";
import {
  OUTCOME_LABEL,
  eventLabel,
  prettify,
  reasonLabel,
} from "@/config/adminDispute";
import type { AdminDispute } from "@/types/adminDispute";
import DisputeStatusBadge from "./DisputeStatusBadge";
import ResolveDisputeForm from "./ResolveDisputeForm";

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-soft-mint/50 bg-warm-ivory p-5">
      <h2 className="mb-3 font-heading text-base font-bold text-deep-teal">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-soft-mint/30 py-2.5 text-sm last:border-b-0">
      <dt className="shrink-0 text-charcoal/65">{label}</dt>
      <dd className="min-w-0 text-right font-semibold break-words text-charcoal">
        {children}
      </dd>
    </div>
  );
}

function EvidenceLinks({ urls }: { urls?: string[] }) {
  if (!urls || urls.length === 0) {
    return <p className="text-sm text-charcoal/60">No evidence uploaded.</p>;
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {urls.map((url, index) => (
        <li key={`${url}-${index}`}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-soft-mint/60 bg-pale-sage px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:bg-soft-mint/35"
          >
            Evidence {index + 1}
            <ExternalLink className="h-3 w-3 text-ocean-teal" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function AdminDisputeDetailView({
  dispute,
}: {
  dispute: AdminDispute;
}) {
  const [resolveOpen, setResolveOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  // Captured once so the render stays pure
  const [now] = useState(() => Date.now());

  const { order, vendorResponse, resolution } = dispute;
  const phone = dispute.phone || order?.client_phone;
  const item = order?.item;
  const itemName = item?.name;
  const pictures = item?.pictures ?? [];

  const deadlinePassed = dispute.respondBy
    ? new Date(dispute.respondBy).getTime() <= now
    : false;
  const isResolved = dispute.status === "resolved";
  const canResolve = !isResolved && (Boolean(vendorResponse) || deadlinePassed);

  return (
    <div className="space-y-6">
      <Toast
        open={Boolean(toast)}
        variant="success"
        title="Dispute resolved"
        message={toast}
        onClose={() => setToast(null)}
      />

      <Link
        href="/admin/disputes"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ocean-teal transition-colors hover:text-deep-teal"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All disputes
      </Link>

      <header className="flex flex-col gap-4 border-b border-deep-teal/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-heading text-2xl font-bold tracking-tight text-deep-teal sm:text-3xl">
              {dispute.reference}
            </h1>
            <DisputeStatusBadge status={dispute.status} />
          </div>
          <p className="mt-1 text-sm text-charcoal/70">
            {reasonLabel(dispute.reason)} · raised {formatDateTime(dispute.createdAt)}
          </p>
        </div>

        {!isResolved && (
          <div className="sm:text-right">
            <Button
              size="md"
              disabled={!canResolve}
              onClick={() => setResolveOpen(true)}
              leftIcon={<Gavel className="h-4 w-4" aria-hidden="true" />}
              className="w-full sm:w-auto"
            >
              Resolve dispute
            </Button>
          </div>
        )}
      </header>

      {!isResolved && !canResolve && (
        <p className="rounded-xl border border-soft-mint/50 bg-pale-sage px-4 py-3 text-sm text-charcoal/80">
          You can decide this dispute once the vendor has replied
          {dispute.respondBy
            ? `, or after the response deadline (${formatDateTime(dispute.respondBy)}).`
            : "."}
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card title="Buyer's complaint">
            <p className="text-sm leading-relaxed whitespace-pre-line text-charcoal/85">
              {dispute.description || "The buyer did not add a description."}
            </p>
            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold tracking-wider text-charcoal/60 uppercase">
                Buyer evidence
              </p>
              <EvidenceLinks urls={dispute.evidence} />
            </div>
          </Card>

          <Card title="Vendor's response">
            {vendorResponse ? (
              <>
                <p className="mb-2 font-mono text-[11px] text-charcoal/60">
                  Replied {formatDateTime(vendorResponse.respondedAt)}
                </p>
                <p className="text-sm leading-relaxed whitespace-pre-line text-charcoal/85">
                  {vendorResponse.message}
                </p>
                <div className="mt-4">
                  <p className="mb-2 text-xs font-semibold tracking-wider text-charcoal/60 uppercase">
                    Vendor evidence
                  </p>
                  <EvidenceLinks urls={vendorResponse.evidence} />
                </div>
              </>
            ) : (
              <p className="text-sm text-charcoal/65">
                The vendor has not replied yet
                {dispute.respondBy
                  ? `. They have until ${formatDateTime(dispute.respondBy)}.`
                  : "."}
              </p>
            )}
          </Card>

          {resolution && (
            <Card title="Final decision">
              <dl>
                <Field label="Outcome">
                  {OUTCOME_LABEL[resolution.outcome] ?? prettify(resolution.outcome)}
                </Field>
                {typeof resolution.refundAmount === "number" && (
                  <Field label="Refunded to buyer">
                    {formatNaira(resolution.refundAmount)}
                  </Field>
                )}
                <Field label="Decided">{formatDateTime(resolution.resolvedAt)}</Field>
                {resolution.moneyMovement && (
                  <Field label="Money movement">
                    {prettify(resolution.moneyMovement)}
                  </Field>
                )}
              </dl>
              {resolution.reason && (
                <p className="mt-3 rounded-xl bg-pale-sage px-4 py-3 text-sm leading-relaxed text-charcoal/85">
                  {resolution.reason}
                </p>
              )}
            </Card>
          )}

          <Card title="Audit trail">
            {dispute.events?.length ? (
              <ol className="relative ml-2 space-y-5 border-l border-soft-mint/60 pl-5">
                {dispute.events.map((event, index) => (
                  <li key={`${event.type}-${event.at}-${index}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[26px] h-2.5 w-2.5 rounded-full border-2 border-warm-ivory bg-ocean-teal"
                    />
                    <p className="text-sm font-semibold text-charcoal">
                      {eventLabel(event.type)}
                    </p>
                    <p className="font-mono text-[11px] text-charcoal/60">
                      {formatDateTime(event.at)} · by {prettify(event.by)}
                      {event.actorId ? ` (${event.actorId})` : ""}
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-charcoal/60">No events recorded.</p>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Order">
            <dl>
              <Field label="Reference">
                <span className="font-mono text-xs">{order?.reference}</span>
              </Field>
              {order?.trackingId && (
                <Field label="Tracking ID">
                  <span className="font-mono text-xs">{order.trackingId}</span>
                </Field>
              )}
              {itemName && <Field label="Item">{itemName}</Field>}
              {typeof item?.quantity === "number" && (
                <Field label="Quantity">{item.quantity}</Field>
              )}
              {typeof item?.unit_price === "number" && (
                <Field label="Unit price">{formatNaira(item.unit_price)}</Field>
              )}
              <Field label="Amount">{formatNaira(order?.amount ?? 0)}</Field>
              {typeof order?.refundedAmount === "number" && order.refundedAmount > 0 && (
                <Field label="Refunded">{formatNaira(order.refundedAmount)}</Field>
              )}
              {order?.transactionStatus && (
                <Field label="Order status">{prettify(order.transactionStatus)}</Field>
              )}
            </dl>
            {item?.description && (
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                {item.description}
              </p>
            )}
            {pictures.length > 0 && (
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {pictures.map((picture, index) => (
                  <li key={picture.public_id ?? `${picture.url}-${index}`}>
                    <a
                      href={picture.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block overflow-hidden rounded-xl border border-soft-mint/60 bg-pale-sage"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={picture.url}
                        alt={`${itemName ?? "Item"} photo ${index + 1}`}
                        loading="lazy"
                        className="aspect-square w-full object-cover"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Buyer">
            <p className="text-sm font-semibold text-charcoal">
              {order?.client_name || "Unknown buyer"}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {phone && (
                <li>
                  <a
                    href={`tel:${phone}`}
                    className="inline-flex items-center gap-2 font-mono text-charcoal transition-colors hover:text-ocean-teal"
                  >
                    <Phone className="h-4 w-4 text-ocean-teal" aria-hidden="true" />
                    {phone}
                  </a>
                </li>
              )}
              {order?.client_email && (
                <li>
                  <a
                    href={`mailto:${order.client_email}`}
                    className="inline-flex items-center gap-2 break-all text-charcoal transition-colors hover:text-ocean-teal"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-ocean-teal" aria-hidden="true" />
                    {order.client_email}
                  </a>
                </li>
              )}
            </ul>
          </Card>
        </div>
      </div>

      <Modal
        open={resolveOpen}
        onClose={() => setResolveOpen(false)}
        title="Resolve dispute"
      >
        <ResolveDisputeForm
          dispute={dispute}
          onCancel={() => setResolveOpen(false)}
          onResolved={(message) => {
            setResolveOpen(false);
            setToast(message);
          }}
        />
      </Modal>
    </div>
  );
}