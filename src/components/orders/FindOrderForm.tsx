"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TrackStepShell from "./TrackStepShell";
import { FormError, TrackButton, TrackField } from "./TrackField";
import { getApiErrorMessage } from "@/lib/errors";
import { getSavedBuyerEmail } from "@/lib/buyerEmail";
import { trackStepUrl, trackingEmailKey } from "@/lib/orderTracking";
import { useRequestTrackingCodeMutation } from "@/store/api/ordersApi";
import { normalizeOrderReference } from "@/validation/orderTracking";

export default function FindOrderForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [requestCode, { isLoading }] = useRequestTrackingCodeMutation();

  // Supports links like /orders/track?ref=TRK-83920475
  const [trackingId, setTrackingId] = useState(() =>
    (searchParams.get("ref") ?? "").slice(0, 20).toUpperCase(),
  );
  const [error, setError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | undefined>();

  const handleChange = (value: string) => {
    setTrackingId(value.toUpperCase());
    setError(undefined);
    setFormError(undefined);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    const id = normalizeOrderReference(trackingId);
    if (!id) {
      setError("Enter your tracking ID.");
      return;
    }

    try {
      const savedEmail = getSavedBuyerEmail();

      // Emails a one-time code. The saved email is sent with the tracking ID.
      await requestCode({
        trackingId: id,
        ...(savedEmail ? { email: savedEmail } : {}),
      }).unwrap();

      if (savedEmail) {
        // Same place the OTP screen reads it from, so it can verify the code.
        try {
          sessionStorage.setItem(trackingEmailKey(id), savedEmail);
        } catch {
          // storage unavailable: the code page will send the buyer to the email step
        }
        router.push(trackStepUrl("otp", id));
      } else {
        router.push(trackStepUrl("verify", id));
      }
    } catch (err) {
      setFormError(
        getApiErrorMessage(
          err,
          "We couldn't send a code for this tracking ID. Please try again.",
        ),
      );
    }
  };

  return (
    <TrackStepShell
      backHref="/"
      title="Find Your Order"
      subtitle="Enter the tracking ID we emailed you after payment. We'll verify your access before showing private details."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <FormError message={formError} />
          <TrackField
            id="tracking-id"
            name="trackingId"
            type="text"
            label="Tracking ID"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            value={trackingId}
            error={error}
            disabled={isLoading}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="TRK-83920475"
            className="font-semibold text-ocean-teal placeholder:font-normal"
          />
        </div>

        <TrackButton
          type="submit"
          loading={isLoading}
          loadingText="Sending code…"
          disabled={!trackingId.trim()}
        >
          Continue
        </TrackButton>
      </form>
    </TrackStepShell>
  );
}