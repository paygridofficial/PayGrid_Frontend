"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyButton({
  value,
  label,
}: {
  value: string;
  /** What is being copied, e.g. "delivery code". Used for the accessible name. */
  label: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable: the code is still on screen to copy by hand
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-soft-mint/60 bg-white px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:bg-soft-mint/30 focus-visible:ring-2 focus-visible:ring-soft-mint focus-visible:outline-none"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5 text-ocean-teal" aria-hidden="true" />
          <span>Copy code</span>
        </>
      )}
    </button>
  );
}