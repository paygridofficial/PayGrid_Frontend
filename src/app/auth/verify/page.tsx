"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Toast from "@/components/ui/Toast";
import PasswordToggleButton from "@/components/ui/PasswordToggleButton";
import {
  useResendOtpMutation,
  useVerifyOtpMutation,
} from "@/store/api/authApi";
import { getApiErrorMessage } from "@/lib/errors";
import { OTP_LENGTH, validateOtp } from "@/validation/otp";
import { maskEmail } from "@/lib/maskEmail";

const RESEND_COOLDOWN_SECONDS = 60;

const VerifyForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";
  const isResetFlow = searchParams.get("flow") === "reset";

  const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();
  const [resendOtp, { isLoading: isResending }] = useResendOtpMutation();

  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | undefined>();
  const [showResend, setShowResend] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordError, setPasswordError] = useState<string | undefined>();
  const [cooldown, setCooldown] = useState(0);
  const [toast, setToast] = useState<{
    variant: "error" | "success";
    title: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const handleOtpChange = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, OTP_LENGTH);
    setOtp(digits);
    if (otpError) setOtpError(validateOtp(digits).otp);
  };

  const handleVerify = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const errors = validateOtp(otp);
    if (errors.otp) {
      setOtpError(errors.otp);
      return;
    }
    setOtpError(undefined);

    try {
      const res = await verifyOtp({ email, otp }).unwrap();
      setToast({
        variant: "success",
        title: "Verified",
        message: res.message,
      });
      setTimeout(() => {
        router.push(
          isResetFlow
            ? `/auth/reset-password?email=${encodeURIComponent(email)}`
            : "/auth/login",
        );
      }, 800);
    } catch (err) {
      setToast({
        variant: "error",
        title: "Verification failed",
        message: getApiErrorMessage(
          err,
          "We couldn't verify that code. Please try again.",
        ),
      });
    }
  };

  const handleResend = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!password) {
      setPasswordError("Enter your password to resend the code.");
      return;
    }
    setPasswordError(undefined);

    try {
      const res = await resendOtp({ email, password }).unwrap();
      setToast({
        variant: "success",
        title: "Code sent",
        message: res.message,
      });
      setCooldown(RESEND_COOLDOWN_SECONDS);
      setPassword("");
      setShowResend(false);
    } catch (err) {
      setToast({
        variant: "error",
        title: "Couldn't resend code",
        message: getApiErrorMessage(
          err,
          "We couldn't resend the code right now. Please try again.",
        ),
      });
    }
  };

  if (!email) {
    return (
      <div className="w-full font-sans">
        <div className="mb-7">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-ocean-teal">
            Verify
          </p>
          <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Missing email
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
            We don&apos;t know which account to verify. Start again from sign in
            or password reset.
          </p>
        </div>
        <Link
          href="/auth/login"
          className="block rounded-2xl bg-deep-teal px-6 py-3 text-center text-sm font-medium text-warm-ivory shadow-sm transition-colors hover:bg-ocean-teal"
        >
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full font-sans">
      <Toast
        open={Boolean(toast)}
        variant={toast?.variant ?? "info"}
        title={toast?.title}
        message={toast?.message}
        onClose={() => setToast(null)}
      />

      <div className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-ocean-teal">
          Verification
        </p>
        <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
          Enter your code
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
          We sent a {OTP_LENGTH}-digit code to{" "}
          <span className="font-semibold text-charcoal">
            {maskEmail(email)}
          </span>
          .
        </p>
      </div>

      <form onSubmit={handleVerify} noValidate className="space-y-4">
        <Input
          id="verify-otp"
          name="otp"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          label="Verification code"
          disabled={isVerifying}
          value={otp}
          error={otpError}
          maxLength={OTP_LENGTH}
          onChange={(e) => handleOtpChange(e.target.value)}
          placeholder="123456"
          className="tracking-[0.4em]"
        />

        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          loading={isVerifying}
          loadingText="Verifying..."
          className="mt-2"
        >
          Verify
        </Button>
      </form>

      <div className="mt-5 border-t border-soft-mint/30 pt-4">
        {showResend ? (
          <form onSubmit={handleResend} noValidate className="space-y-3">
            <Input
              id="resend-password"
              name="password"
              type={showPassword ? "text" : "password"}
              label="Confirm your password"
              autoComplete="current-password"
              disabled={isResending}
              value={password}
              error={passwordError}
              rightAddon={
                <PasswordToggleButton
                  visible={showPassword}
                  disabled={isResending}
                  onToggle={() => setShowPassword((prev) => !prev)}
                />
              }
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) setPasswordError(undefined);
              }}
              placeholder="Enter your password"
            />
            <div className="flex gap-3">
              <Button
                type="button"
                variant="ghost"
                size="md"
                fullWidth
                disabled={isResending}
                onClick={() => setShowResend(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="secondary"
                size="md"
                fullWidth
                loading={isResending}
                loadingText="Sending..."
              >
                Send new code
              </Button>
            </div>
          </form>
        ) : (
          <p className="text-center text-sm text-charcoal/75">
            Didn&apos;t get a code?{" "}
            <button
              type="button"
              disabled={cooldown > 0}
              onClick={() => setShowResend(true)}
              className="font-semibold text-ocean-teal transition-colors hover:text-deep-teal hover:underline disabled:cursor-not-allowed disabled:opacity-60 disabled:no-underline"
            >
              {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend code"}
            </button>
          </p>
        )}

        <p className="mt-4 text-center text-sm text-charcoal/75">
          <Link
            href="/auth/login"
            className="font-semibold text-ocean-teal transition-colors hover:text-deep-teal hover:underline"
          >
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

const VerifyPage = () => (
  <Suspense fallback={null}>
    <VerifyForm />
  </Suspense>
);

export default VerifyPage;
