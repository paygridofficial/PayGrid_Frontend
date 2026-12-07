"use client";

import React, { useState } from "react";
import { Check, Copy, Link2 } from "lucide-react";
import { formatNaira, formatShortDate } from "@/lib/format";
import type { PaymentRequest } from "@/types/paymentRequest";
import OpenCreateRequestButton from "./OpenCreateRequestButton";

type ApiPaymentRequest = PaymentRequest & {
  _id?: string;
  client_name?: string;
  client_email?: string;
  amount?: number;
  transactionStatus?: string;
  item: {
    name?: string;
    description?: string;
    quantity: number;
    unit_price: number;
    pictures?: Array<{ url?: string; public_id?: string } | string>;
  };
};

function getRowKey(req: ApiPaymentRequest): string {
  return req._id || req.id || req.reference;
}

function getItemTitle(req: ApiPaymentRequest): string {
  return req.item?.name || req.name || "Untitled item";
}

function getTotalAmount(req: ApiPaymentRequest): number {
  if (typeof req.amount === "number" && !Number.isNaN(req.amount)) {
    return req.amount;
  }
  return (req.item?.quantity || 0) * (req.item?.unit_price || 0);
}

function formatStatusLabel(rawStatus?: string): string {
  if (!rawStatus || !rawStatus.trim()) return "Pending";
  return rawStatus
    .trim()
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function getStatusBadgeClasses(rawStatus?: string): string {
  const normalized = (rawStatus || "").trim().toLowerCase();

  if (
    ["paid", "completed", "successful", "success", "settled"].includes(
      normalized,
    )
  ) {
    return "bg-success-soft text-success border-success/25";
  }

  if (
    [
      "failed",
      "error",
      "expired",
      "cancelled",
      "canceled",
      "declined",
    ].includes(normalized)
  ) {
    return "bg-error-soft text-error border-error/25";
  }

  if (
    ["awaiting_payment", "awaiting payment", "processing"].includes(normalized)
  ) {
    return "bg-pale-sage text-ocean-teal border-soft-mint/60";
  }

  return "bg-warning-soft text-warning border-warning/25";
}

function RequestStatusPill({ status }: { status?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap ${getStatusBadgeClasses(
        status,
      )}`}
    >
      {formatStatusLabel(status)}
    </span>
  );
}

export default function PaymentRequestsView({
  items,
}: {
  items: ApiPaymentRequest[];
}) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopyLink = async (req: ApiPaymentRequest) => {
    const key = getRowKey(req);
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const shareUrl = `${origin}/pay/${encodeURIComponent(req.reference)}`;

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {}
  };

  if (items.length === 0) {
    return (
      <div className="h-full w-full rounded-2xl border border-dashed border-soft-mint/60 bg-warm-ivory px-6 py-12 text-center">
        <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl bg-pale-sage text-ocean-teal">
          <Link2 aria-hidden="true" className="h-5 w-5" />
        </div>

        <h2 className="font-heading text-lg font-bold text-charcoal">
          No payment requests yet
        </h2>

        <p className="mx-auto mt-1 max-w-sm text-sm text-charcoal/70">
          Create your first one to get a link you can send to a buyer on
          WhatsApp.
        </p>

        <div className="mt-5 flex justify-center">
          <OpenCreateRequestButton
            label="Create payment request"
            className="w-full sm:w-auto"
          />
        </div>
      </div>
    );
  }

  const totalVolume = items.reduce((sum, req) => sum + getTotalAmount(req), 0);

  return (
    <div className="space-y-4">
      {/* Light Ledger Summary Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-soft-mint/50 bg-warm-ivory px-4 py-3 text-xs sm:px-5 sm:text-sm">
        <div>
          <span className="text-charcoal/65">Total requests: </span>
          <span className="font-mono font-bold tabular-nums text-charcoal">
            {items.length}
          </span>
        </div>

        <div>
          <span className="text-charcoal/65">Total volume: </span>
          <span className="font-mono font-bold tabular-nums text-ocean-teal">
            {formatNaira(totalVolume)}
          </span>
        </div>
      </div>

      {/* Phones: light ledger cards */}
      <ul className="space-y-3 md:hidden">
        {items.map((req) => {
          const rowKey = getRowKey(req);
          const title = getItemTitle(req);
          const total = getTotalAmount(req);
          const status = req.transactionStatus;
          const isCopied = copiedKey === rowKey;

          return (
            <li
              key={rowKey}
              className="rounded-2xl border border-soft-mint/50 bg-warm-ivory p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-heading text-base font-bold text-charcoal">
                    {title}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-charcoal/55">
                    {req.reference}
                  </p>
                </div>

                <RequestStatusPill status={status} />
              </div>

              <div className="mt-3 flex items-baseline justify-between border-t border-soft-mint/35 pt-3">
                <span className="text-xs text-charcoal/70">
                  {req.item.quantity} × {formatNaira(req.item.unit_price)}
                  {req.client_name ? ` · ${req.client_name}` : ""}
                </span>
                <span className="font-mono text-base font-bold tabular-nums text-charcoal">
                  {formatNaira(total)}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 border-t border-soft-mint/35 pt-3">
                <span className="font-mono text-[11px] text-charcoal/60">
                  {formatShortDate(req.createdAt)}
                </span>

                <button
                  type="button"
                  onClick={() => handleCopyLink(req)}
                  aria-label={`Copy payment link for ${title}`}
                  className="group inline-flex items-center gap-1.5 rounded-xl border border-soft-mint/60 bg-pale-sage px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:bg-soft-mint/35"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-ocean-teal" />
                      <span>Copy link</span>
                    </>
                  )}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Tablet and desktop: light ledger table with one column per field */}
      <div className="hidden overflow-x-auto rounded-lg border border-soft-mint/50 bg-warm-ivory md:block">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">Your payment requests</caption>
          <thead className="border-b border-soft-mint/45 bg-pale-sage font-mono text-[11px] font-semibold tracking-wider text-charcoal/80 uppercase">
            <tr>
              <th scope="col" className="px-4 py-3.5">
                Item
              </th>
              <th scope="col" className="px-4 py-3.5">
                Client
              </th>
              <th scope="col" className="px-4 py-3.5">
                Reference
              </th>
              <th scope="col" className="px-4 py-3.5">
                Total
              </th>
              <th scope="col" className="px-4 py-3.5">
                Status
              </th>
              <th scope="col" className="px-4 py-3.5">
                Created
              </th>
              <th scope="col" className="px-4 py-3.5 text-right">
                Link
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-soft-mint/35">
            {items.map((req) => {
              const rowKey = getRowKey(req);
              const title = getItemTitle(req);
              const total = getTotalAmount(req);
              const status = req.transactionStatus;
              const isCopied = copiedKey === rowKey;

              return (
                <tr
                  key={rowKey}
                  className="transition-colors hover:bg-pale-sage/55"
                >
                  <td className="px-4 py-3.5 font-semibold text-charcoal">
                    {title}
                  </td>

                  <td className="px-4 py-3.5 text-xs text-charcoal/75">
                    {req.client_name || "—"}
                  </td>

                  <td className="px-4 py-3.5 font-mono text-xs text-charcoal/75">
                    {req.reference || "—"}
                  </td>

                  <td className="px-4 py-3.5 font-mono text-sm font-bold tabular-nums text-charcoal">
                    {formatNaira(total)}
                  </td>

                  <td className="px-4 py-3.5">
                    <RequestStatusPill status={status} />
                  </td>

                  <td className="px-4 py-3.5 font-mono text-xs text-charcoal/70">
                    {formatShortDate(req.createdAt)}
                  </td>

                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleCopyLink(req)}
                      aria-label={`Copy payment link for ${title}`}
                      className="group inline-flex items-center gap-1.5 rounded-xl border border-soft-mint/60 bg-pale-sage px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:bg-soft-mint/35"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-success" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-ocean-teal" />
                          <span>Copy link</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
