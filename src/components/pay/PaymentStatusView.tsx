"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  HelpCircle,
  House,
  Info,
  Loader2,
  PackageSearch,
  RefreshCw,
} from "lucide-react";

export type StatusPhase =
  "checking" | "paid" | "failed" | "unconfirmed" | "missing";

const primaryActionClass =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-deep-teal px-5 py-2.5 text-sm font-semibold text-warm-ivory transition-colors hover:bg-ocean-teal";

const secondaryActionClass =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-soft-mint/65 bg-pale-sage px-4 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-soft-mint/30";

export default function PaymentStatusView({
  phase,
  reference,
  trackingId,
  linkReference,
  onCheckAgain,
}: {
  phase: StatusPhase;
  reference: string | null;
  trackingId?: string | null;
  linkReference: string | null;
  onCheckAgain: () => void;
}) {
  const [copiedRef, setCopiedRef] = useState(false);

  // Buyers see the tracking ID. The payment reference is only a fallback
  // for the moment the API has not sent a tracking ID yet.
  const shownId = trackingId || reference;
  const idLabel = trackingId ? "Tracking ID" : "Reference";
  const idWord = trackingId ? "tracking ID" : "reference";

  // Opens the order tracking page with the tracking ID already filled in.
  const trackOrderHref = trackingId
    ? `/orders/track?ref=${encodeURIComponent(trackingId)}`
    : "/orders/track";

  const handleCopyReference = async () => {
    if (!shownId) return;
    try {
      await navigator.clipboard.writeText(shownId);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {}
  };

  return (
    <section
      aria-live="polite"
      className="mx-auto w-full max-w-lg rounded-2xl border border-soft-mint/60 bg-warm-ivory p-6 text-center shadow-[0_10px_28px_rgba(15,42,46,0.05)] sm:p-8"
    >
      {phase === "checking" && (
        <div role="status" className="space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-soft-mint/55 bg-pale-sage text-ocean-teal">
            <Loader2
              className="h-6 w-6 animate-spin motion-reduce:animate-none"
              aria-hidden="true"
            />
          </div>
          <h1 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
            Confirming your payment…
          </h1>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-charcoal/70">
            Please keep this page open. This usually takes a few seconds.
          </p>
        </div>
      )}

      {phase === "paid" && (
        <div className="space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-success/25 bg-success-soft text-success">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-heading text-xl font-bold text-deep-teal sm:text-2xl">
            Payment confirmed
          </h1>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-charcoal/75">
            Your payment has been received. Keep this {idWord} for your
            records.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <Link href={trackOrderHref} className={primaryActionClass}>
              <PackageSearch className="h-4 w-4" aria-hidden="true" />
              <span>Track order</span>
            </Link>
            <Link href="/" className={secondaryActionClass}>
              <House className="h-4 w-4 text-ocean-teal" aria-hidden="true" />
              <span>Return home</span>
            </Link>
          </div>
          {linkReference && (
            <div>
              <Link
                href={`/pay/${encodeURIComponent(linkReference)}`}
                className="text-xs font-semibold text-ocean-teal transition-colors hover:text-deep-teal hover:underline"
              >
                Back to payment link
              </Link>
            </div>
          )}
        </div>
      )}

      {phase === "failed" && (
        <div className="space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-error/25 bg-error-soft text-error">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
            Your payment didn&apos;t go through
          </h1>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-charcoal/75">
            If you were charged, contact the seller and quote the {idWord}
            below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {linkReference && (
              <Link
                href={`/pay/${encodeURIComponent(linkReference)}`}
                className={primaryActionClass}
              >
                Try again
              </Link>
            )}
            <button
              type="button"
              onClick={onCheckAgain}
              className={secondaryActionClass}
            >
              <RefreshCw
                className="h-4 w-4 text-ocean-teal"
                aria-hidden="true"
              />
              <span>Re-check status</span>
            </button>
          </div>
        </div>
      )}

      {phase === "unconfirmed" && (
        <div className="space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-warning/25 bg-warning-soft text-warning">
            <Clock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
            We haven&apos;t confirmed your payment yet
          </h1>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-charcoal/75">
            Some payments take a little longer. Check again in a moment. If you
            were charged, keep the {idWord} below and contact the seller.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <button
              type="button"
              onClick={onCheckAgain}
              className={primaryActionClass}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Check again</span>
            </button>
            {linkReference && (
              <Link
                href={`/pay/${encodeURIComponent(linkReference)}`}
                className={secondaryActionClass}
              >
                View request
              </Link>
            )}
          </div>
        </div>
      )}

      {phase === "missing" && (
        <div className="space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-soft-mint/55 bg-pale-sage text-ocean-teal">
            <HelpCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="font-heading text-xl font-bold text-charcoal sm:text-2xl">
            We couldn&apos;t find your payment
          </h1>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-charcoal/75">
            Open the payment link you were sent and try again. If you were
            charged, contact the seller.
          </p>
        </div>
      )}

      {shownId && phase !== "missing" && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-soft-mint/40 pt-4 text-xs">
          <span className="text-charcoal/60">{idLabel}</span>
          <span className="rounded-lg bg-pale-sage px-2.5 py-1 font-mono font-semibold text-charcoal">
            {shownId}
          </span>
          <button
            type="button"
            onClick={handleCopyReference}
            aria-label={`Copy ${idWord}`}
            className="inline-flex items-center gap-1 rounded-lg border border-soft-mint/60 bg-pale-sage/75 px-2.5 py-1 font-medium text-charcoal transition-colors hover:bg-soft-mint/30"
          >
            {copiedRef ? (
              <>
                <Check
                  className="h-3.5 w-3.5 text-success"
                  aria-hidden="true"
                />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy
                  className="h-3.5 w-3.5 text-ocean-teal"
                  aria-hidden="true"
                />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      )}

      {phase === "paid" && (
        <div
          role="note"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-warning/25 bg-warning-soft/60 px-3.5 py-3 text-left text-xs leading-relaxed text-charcoal/80"
        >
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-warning"
            aria-hidden="true"
          />
          <p>
            {trackingId
              ? "Copy your tracking ID above, or find it in the confirmation email we sent you. You will need it to track your order."
              : "Your tracking ID is in the confirmation email we sent you. You will need it to track your order."}
          </p>
        </div>
      )}
    </section>
  );
}