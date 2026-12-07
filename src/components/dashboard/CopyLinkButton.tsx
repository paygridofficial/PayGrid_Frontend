"use client";

import { useState } from "react";

export default function CopyLinkButton({
  reference,
  itemName,
}: {
  reference: string;
  itemName: string;
}) {
  const [copied, setCopied] = useState(false);

  // Built at click time, so it always uses the real domain.
  const buildLink = () => `${window.location.origin}/pay/${reference}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buildLink());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard needs HTTPS or localhost. Ignore if the browser blocks it.
    }
  };

  const shareOnWhatsApp = () => {
    const text = `Pay for ${itemName}: ${buildLink()}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div className="flex items-center gap-3 text-sm font-medium">
      <button
        type="button"
        onClick={copy}
        className="text-ocean-teal hover:underline"
      >
        {copied ? "Copied" : "Copy link"}
      </button>
      <button
        type="button"
        onClick={shareOnWhatsApp}
        className="text-ocean-teal hover:underline"
      >
        WhatsApp
      </button>
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}
