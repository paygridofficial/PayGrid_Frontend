"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TrackStepShell from "./TrackStepShell";
import TrackLoader from "./TrackLoader";
import { FormError, TrackButton, TrackField } from "./TrackField";
import { getApiErrorMessage } from "@/lib/errors";
import {
  getValidReference,
  trackStepUrl,
  trackedOrderKey,
  trackingEmailKey,
} from "@/lib/orderTracking";
import { useHydrated } from "@/lib/useHydrated";
import { useSessionStorageValue } from "@/lib/useSessionStorageValue";
import {
  useRequestTrackingCodeMutation,
  useVerifyTrackedOrderMutation,
} from "@/store/api/ordersApi";
import { OTP_LENGTH, validateOtp } from "@/validation/otp";

const RESEND_COOLDOWN_SECONDS = 60;

export default function OtpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reference = getValidReference(searchParams.get("ref"));

  const hydrated = useHydrated();
  const email = useSessionStorageValue(
    reference ? trackingEmailKey(reference) : "",
  );

  // Set to true once verification succeeds, so the "missing email" redirect
  // below doesn't fight with the navigation to the order page.
  const navigatingRef = useRef(false);

  const [verifyOrder, { isLoading: isVerifying }] =
    useVerifyTrackedOrderMutation();
  const [requestCode, { isLoading: isResending }] =
    useRequestTrackingCodeMutation();

  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | undefined>();
  const [notice, setNotice] = useState<string | undefined>();
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN_SECONDS);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  // Missing reference or email: restart from the right step.
  useEffect(() => {
    if (!hydrated || navigatingRef.current) return;
    if (!reference) router.replace(trackStepUrl(""));
    else if (!email) router.replace(trackStepUrl("verify", reference));
  }, [hydrated, reference, email, router]);

  if (!reference || !email) return <TrackLoader />;

  const handleChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, OTP_LENGTH);
    setOtp(digits);
    setError(undefined);
    setFormError(undefined);
    setNotice(undefined);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isVerifying) return;

    const errors = validateOtp(otp);
    if (errors.otp) {
      setError(errors.otp);
      return;
    }

    try {
      // Returns the order and uses the code up, so keep the order for the next page.
      const order = await verifyOrder({ email, otp }).unwrap();

      // Stop the redirect effect from sending the buyer back to the email step.
      navigatingRef.current = true;

      try {
        sessionStorage.setItem(trackedOrderKey(reference), JSON.stringify(order));
        sessionStorage.removeItem(trackingEmailKey(reference));
      } catch {
        // storage unavailable: the order page will ask the buyer to start again
      }
      router.push(`/orders/track/${encodeURIComponent(reference)}`);
    } catch (err) {
      navigatingRef.current = false;
      setFormError(
        getApiErrorMessage(
          err,
          "We couldn't verify that code. Please try again.",
        ),
      );
    }
  };

  const handleResend = async () => {
    if (cooldown > 0 || isResending) return;
    setFormError(undefined);
    try {
      await requestCode({ trackingId: reference, email }).unwrap();
      setNotice("A new code has been sent to the email used for this purchase.");
      setCooldown(RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      setFormError(
        getApiErrorMessage(
          err,
          "We couldn't resend the code right now. Please try again.",
        ),
      );
    }
  };

  return (
    <TrackStepShell
      backHref={trackStepUrl("", reference)}
      title="Enter Verification Code"
      subtitle="Enter the 6 digit verification code sent to your email address. It expires in 10 minutes."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <FormError message={formError} />
          <TrackField
            id="track-otp"
            name="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            aria-label="Verification code"
            maxLength={OTP_LENGTH}
            value={otp}
            error={error}
            disabled={isVerifying}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="000000"
            className="text-center text-lg font-semibold tracking-[0.55em] placeholder:font-normal"
          />
        </div>

        <TrackButton
          type="submit"
          loading={isVerifying}
          loadingText="Verifying…"
          disabled={otp.length !== OTP_LENGTH}
        >
          Verify Order
        </TrackButton>
      </form>

      <div className="mt-5 text-center text-sm text-charcoal/75">
        {notice && (
          <p role="status" className="mb-1 font-medium text-success">
            {notice}
          </p>
        )}
        <p>
          Didn&apos;t get a code?{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={cooldown > 0 || isResending}
            className="font-semibold text-ocean-teal transition-colors hover:text-deep-teal hover:underline disabled:cursor-not-allowed disabled:no-underline disabled:opacity-60"
          >
            {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
          </button>
        </p>
      </div>
    </TrackStepShell>
  );
}