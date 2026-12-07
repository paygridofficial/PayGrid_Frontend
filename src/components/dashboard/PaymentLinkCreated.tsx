"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import type { CreatedPaymentLink } from "@/types/paymentRequest";
import { buildBuyerLink } from "@/lib/buyerLink";

const timeFormat = new Intl.DateTimeFormat("en-NG", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Africa/Lagos",
});

export default function PaymentLinkCreated({
  link,
  itemName,
  onDone,
}: {
  link: CreatedPaymentLink;
  itemName: string;
  onDone: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const buyerLink = buildBuyerLink(link.reference);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buyerLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard needs HTTPS or localhost. The vendor can still copy by hand.
    }
  };

  const shareOnWhatsApp = () => {
    const text = `Pay for ${itemName}: ${buyerLink}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div role="status" className="space-y-4">
      <div>
        <h3 className="font-heading text-lg font-bold text-charcoal">
          Payment link ready
        </h3>
        <p className="mt-1 text-sm text-charcoal/70">
          Send this link to your buyer. It expires at{" "}
          {timeFormat.format(new Date(link.expiresAt))}.
        </p>
      </div>

      <div>
        <label
          htmlFor="created-link"
          className="mb-1 block text-xs font-medium text-charcoal/70"
        >
          Reference {link.reference}
        </label>
        <input
          id="created-link"
          readOnly
          value={buyerLink}
          onFocus={(e) => e.currentTarget.select()}
          className="w-full rounded-xl border border-soft-mint/60 bg-warm-ivory px-3.5 py-2.5 text-sm text-charcoal"
        />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="secondary" size="md" onClick={copy}>
          {copied ? "Copied" : "Copy link"}
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={shareOnWhatsApp}
        >
          Share on WhatsApp
        </Button>
        <Button type="button" variant="primary" size="md" onClick={onDone}>
          Done
        </Button>
      </div>
    </div>
  );
}
