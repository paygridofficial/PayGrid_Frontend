"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { buildTrackingLink } from "@/lib/trackingLink";

// Gives the vendor the link to send the buyer, so they can follow the order,
// confirm delivery, or report a problem.
export default function ShareTrackingLink({
  trackingId,
  itemName,
}: {
  trackingId: string;
  itemName: string;
}) {
  const [copied, setCopied] = useState(false);
  const link = buildTrackingLink(trackingId);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard needs HTTPS or localhost. The vendor can still copy by hand.
    }
  };

  const shareOnWhatsApp = () => {
    const text = `Your order (${itemName}) is on its way. Track it here and confirm when it arrives: ${link}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div className="space-y-3">
      <div>
        <label
          htmlFor="tracking-link"
          className="mb-1 block text-xs font-medium text-charcoal/70"
        >
          Send this to your buyer
        </label>
        <input
          id="tracking-link"
          readOnly
          value={link}
          onFocus={(e) => e.currentTarget.select()}
          className="w-full rounded-xl border border-soft-mint/60 bg-warm-ivory px-3.5 py-2.5 text-sm text-charcoal"
        />
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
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
      </div>
    </div>
  );
}
