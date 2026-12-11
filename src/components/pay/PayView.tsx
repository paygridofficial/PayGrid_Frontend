"use client";

import React, { useMemo, useState } from "react";
import {
  BadgeCheck,
  Clock,
  ShieldCheck,
  AlertCircle,
  Store,
  Receipt,
} from "lucide-react";
import { formatNaira } from "@/lib/format";
import type { PaymentLinkDetails } from "@/types/paymentLink";
import PayForm from "./PayForm";

const SERVICE_CHARGE = 200;

const timeFormat = new Intl.DateTimeFormat("en-NG", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Africa/Lagos",
});

const UNAVAILABLE: Record<
  Exclude<PaymentLinkDetails["status"], "active">,
  { title: string; message: string }
> = {
  expired: {
    title: "Payment link expired",
    message: "This payment link has expired. Ask the seller for a new one.",
  },
  paid: {
    title: "Already paid",
    message: "This payment has already been made.",
  },
  cancelled: {
    title: "Request cancelled",
    message: "The seller cancelled this payment request.",
  },
};

type PictureEntry = string | { url?: string; public_id?: string };

function normalizePictures(pictures?: PictureEntry[] | null): string[] {
  if (!Array.isArray(pictures)) return [];
  return pictures
    .map((pic) => (typeof pic === "string" ? pic : (pic?.url ?? "")))
    .filter((src): src is string => Boolean(src));
}

export default function PayView({ link }: { link: PaymentLinkDetails }) {
  const pictures = useMemo(
    () => normalizePictures(link.pictures as PictureEntry[] | undefined),
    [link.pictures],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const activePhoto = pictures[selectedIndex] ?? pictures[0] ?? null;
  const quantity = Math.max(1, Number(link.quantity) || 1);
  const unitPrice = Number(link.unitPrice) || 0;
  const subtotal = quantity * unitPrice;
  const serviceCharge = SERVICE_CHARGE;
  const total = subtotal + serviceCharge;

  const formattedExpiry = useMemo(() => {
    if (!link.expiresAt) return null;
    const date = new Date(link.expiresAt);
    if (Number.isNaN(date.getTime())) return null;
    return timeFormat.format(date);
  }, [link.expiresAt]);

  return (
    <div className="mx-auto w-full max-w-full">
      {/* Top Reference & Seller Strip */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-deep-teal/10 bg-pale-sage/55 px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <Store className="h-3.5 w-3.5 text-ocean-teal" aria-hidden="true" />
          <span className="text-charcoal/65">Merchant:</span>
          <span className="font-semibold text-deep-teal">
            {link.vendorName}
          </span>
          {link.vendorVerified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-warm-ivory px-2 py-0.5 font-mono text-[10px] font-semibold text-ocean-teal ring-1 ring-ocean-teal/20">
              <BadgeCheck className="h-3 w-3" aria-hidden="true" />
              Verified
            </span>
          )}
        </div>

        {link.reference && (
          <span className="font-mono text-[11px] font-medium text-charcoal/65">
            Ref: <strong className="text-deep-teal">{link.reference}</strong>
          </span>
        )}
      </div>

      {/* Asymmetric Split Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <section
          aria-labelledby="pay-item"
          className="overflow-hidden rounded-2xl border border-soft-mint/65 bg-warm-ivory shadow-[0_10px_30px_rgba(15,42,46,0.05)] lg:sticky lg:top-28 lg:col-span-7"
        >
          <div className="bg-pale-sage/50">
            {activePhoto ? (
              <img
                src={activePhoto}
                alt={link.itemName}
                className="aspect-4/3 w-full bg-white object-contain sm:aspect-16/11"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex aspect-16/11 w-full flex-col items-center justify-center gap-1 bg-pale-sage/60 text-charcoal/50"
              >
                <span className="font-mono text-[11px] font-semibold tracking-wider uppercase">
                  No Photo
                </span>
                <span className="text-xs">Item preview unavailable</span>
              </div>
            )}
          </div>

          {pictures.length > 1 && (
            <ul
              aria-label="Item gallery thumbnails"
              className="flex gap-2.5 overflow-x-auto border-b border-deep-teal/10 bg-pale-sage/30 px-4 py-3 scrollbar-none [&::-webkit-scrollbar]:hidden"
            >
              {pictures.map((src, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <li key={`${src}-${idx}`} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={`Select photo ${idx + 1}`}
                      aria-pressed={isSelected}
                      className={`overflow-hidden rounded-xl border-2 transition-all ${
                        isSelected
                          ? "border-ocean-teal ring-2 ring-soft-mint/60"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        className="h-14 w-14 object-cover sm:h-16 sm:w-16"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="p-5 sm:p-6">
            <h1
              id="pay-item"
              className="font-heading text-xl font-bold tracking-tight text-deep-teal sm:text-2xl"
            >
              {link.itemName}
            </h1>

            {link.description ? (
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                {link.description}
              </p>
            ) : (
              <p className="mt-2 text-xs text-charcoal/55">
                Escrow-protected item request from {link.vendorName}.
              </p>
            )}
          </div>
        </section>

        <div className="space-y-4 lg:col-span-5">
          <section
            aria-label="Order summary"
            className="rounded-2xl border border-soft-mint/65 bg-warm-ivory p-5 shadow-[0_10px_30px_rgba(15,42,46,0.05)] sm:p-6"
          >
            <div className="mb-3.5 flex items-center justify-between border-b border-deep-teal/10 pb-3">
              <div className="flex items-center gap-2">
                <Receipt
                  className="h-4 w-4 text-ocean-teal"
                  aria-hidden="true"
                />
                <h2 className="font-heading text-sm font-bold tracking-wide text-deep-teal uppercase">
                  Payment Summary
                </h2>
              </div>

              {formattedExpiry && link.status === "active" && (
                <span className="inline-flex items-center gap-1 rounded-full bg-pale-sage px-2.5 py-0.5 font-mono text-[11px] font-medium text-deep-teal">
                  <Clock
                    className="h-3 w-3 text-ocean-teal"
                    aria-hidden="true"
                  />
                  {formattedExpiry}
                </span>
              )}
            </div>

            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-charcoal/75">
                <dt>
                  {quantity} × {formatNaira(unitPrice)}
                </dt>
                <dd className="font-mono tabular-nums text-charcoal">
                  {formatNaira(subtotal)}
                </dd>
              </div>

              <div className="flex items-center justify-between text-charcoal/75">
                <dt>Service fee</dt>
                <dd className="font-mono tabular-nums text-charcoal">
                  {formatNaira(serviceCharge)}
                </dd>
              </div>

              <div className="flex items-center justify-between border-t border-dashed border-deep-teal/15 pt-3 text-base font-bold">
                <dt className="text-deep-teal">Total</dt>
                <dd className="font-mono text-lg tabular-nums text-deep-teal">
                  {formatNaira(total)}
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-start gap-2 rounded-xl bg-pale-sage/60 px-3 py-2.5 text-xs leading-relaxed text-charcoal/75">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-ocean-teal"
                aria-hidden="true"
              />
              <span>
                Funds stay protected in escrow until delivery is confirmed.
              </span>
            </div>
          </section>

          {link.status === "active" ? (
            <section
              aria-labelledby="pay-details"
              className="rounded-2xl border border-soft-mint/65 bg-warm-ivory p-5 shadow-[0_10px_30px_rgba(15,42,46,0.05)] sm:p-6"
            >
              <h2
                id="pay-details"
                className="mb-1 font-heading text-lg font-bold text-deep-teal"
              >
                Your details
              </h2>
              <p className="mb-4 text-xs text-charcoal/65">
                Enter your name and email to continue to checkout.
              </p>

              <PayForm reference={link.reference} />
            </section>
          ) : (
            <div
              role="status"
              className="flex flex-col items-center rounded-2xl border border-soft-mint/65 bg-warm-ivory p-6 text-center shadow-2xs"
            >
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-pale-sage text-deep-teal">
                <AlertCircle className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-base font-bold text-deep-teal">
                {UNAVAILABLE[link.status].title}
              </h2>
              <p className="mt-1 max-w-sm text-sm text-charcoal/75">
                {UNAVAILABLE[link.status].message}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}