"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TrackStepShell from "./TrackStepShell";
import TrackLoader from "./TrackLoader";
import { TrackButton, TrackField } from "./TrackField";
import { EMAIL_REGEX } from "@/config/constants";
import {
  getValidReference,
  trackStepUrl,
  trackingEmailKey,
} from "@/lib/orderTracking";

export default function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reference = getValidReference(searchParams.get("ref"));

  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();

  // No usable tracking ID: go back to the first step.
  useEffect(() => {
    if (!reference) router.replace(trackStepUrl(""));
  }, [reference, router]);

  if (!reference) return <TrackLoader />;

  const handleChange = (value: string) => {
    setEmail(value);
    setError(undefined);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const value = email.trim();
    if (!value) {
      setError("Enter the email address used for this purchase.");
      return;
    }
    if (!EMAIL_REGEX.test(value)) {
      setError("Enter a valid email address.");
      return;
    }

    // The code was already emailed in step 1. The email is sent with it in step 2.
    try {
      sessionStorage.setItem(trackingEmailKey(reference), value);
    } catch {
      // storage unavailable: the code page will send the buyer back here
    }
    router.push(trackStepUrl("otp", reference));
  };

  return (
    <TrackStepShell
      backHref={trackStepUrl("", reference)}
      title="Verify It's You"
      subtitle="Enter the email address used for this purchase"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <TrackField
          id="track-email"
          name="email"
          type="email"
          label="Email address"
          autoComplete="email"
          value={email}
          error={error}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="example@gmail.com"
        />

        <TrackButton type="submit" disabled={!email.trim()}>
          Continue
        </TrackButton>
      </form>
    </TrackStepShell>
  );
}