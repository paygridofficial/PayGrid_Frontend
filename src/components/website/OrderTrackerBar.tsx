"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import {
  normalizeOrderReference,
  validateOrderReference,
} from "@/validation/orderTracking";

const OrderTrackerBar = () => {
  const router = useRouter();

  const [referenceCode, setReferenceCode] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [isTracking, setIsTracking] = useState(false);

  const handleChange = (value: string) => {
    setReferenceCode(value);
    if (error) {
      const nextErrors = validateOrderReference({ referenceCode: value });
      setError(nextErrors.referenceCode);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors = validateOrderReference({ referenceCode });
    if (nextErrors.referenceCode) {
      setError(nextErrors.referenceCode);
      return;
    }

    setError(undefined);
    setIsTracking(true);

    const normalizedCode = normalizeOrderReference(referenceCode);

    try {
      // Navigate to your order tracking route or trigger RTK Query lookup
      router.push(`/orders/track?ref=${encodeURIComponent(normalizedCode)}`);
    } finally {
      setIsTracking(false);
    }
  };

  return (
    <div className="mx-auto mt-10 w-full max-w-4xl rounded-2xl border border-soft-mint/65 bg-warm-ivory/95 px-5 py-5 text-left shadow-xs backdrop-blur-xs sm:px-7 sm:py-6">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-sm font-semibold text-charcoal">
          Already made a purchase?
        </span>
        <span className="text-xs text-charcoal/70 sm:text-sm">
          Track your order, dispute or refund status.
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-3.5 flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-charcoal/55"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 105.5 5.5a7.5 7.5 0 0011.15 11.15z"
              />
            </svg>
          </span>

          <label htmlFor="order-reference" className="sr-only">
            Order reference number
          </label>
          <input
            id="order-reference"
            name="referenceCode"
            type="text"
            autoComplete="off"
            disabled={isTracking}
            value={referenceCode}
            onChange={(e) => handleChange(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "order-reference-error" : undefined}
            placeholder="Enter your order reference number. e.g PG-20420"
            className={`w-full rounded-xl border py-3 pr-4 pl-10 text-sm text-charcoal placeholder:text-charcoal/45 transition-all focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${
              error
                ? "border-error bg-error-soft/35 focus:border-error focus:ring-error/25"
                : "border-soft-mint/65 bg-background focus:border-ocean-teal focus:ring-soft-mint/35"
            }`}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={isTracking}
          loadingText="Tracking..."
          className="h-11 shrink-0 rounded-xl px-8 sm:w-auto"
        >
          Track
        </Button>
      </form>

      {error && (
        <p
          id="order-reference-error"
          className="mt-2 text-xs font-medium text-error"
        >
          {error}
        </p>
      )}

      <div className="mt-3.5 flex items-center gap-2 text-xs text-charcoal/65">
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-charcoal/60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
          />
        </svg>
        <span>We&apos;ll verify access before showing private order information.</span>
      </div>
    </div>
  );
};

export default OrderTrackerBar;