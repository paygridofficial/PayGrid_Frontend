"use client";

import React, { useState } from "react";
import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { ForgotPasswordErrors } from "@/types/auth";
import { validateForgotPasswordForm } from "@/validation/password";
import { useForgotPasswordMutation } from "@/store/api/authApi";
import { getApiErrorMessage } from "@/lib/errors";
import { maskEmail } from "@/lib/maskEmail";

const ForgotPassword = () => {
  const [forgotPassword, { isLoading: isSubmitting }] =
    useForgotPasswordMutation();

  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<ForgotPasswordErrors>({});
  const [touched, setTouched] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleChange = (value: string) => {
    setEmail(value);
    if (touched || errors.email) {
      const next = validateForgotPasswordForm({ email: value });
      setErrors({ email: next.email });
    }
  };

  const handleBlur = () => {
    setTouched(true);
    const next = validateForgotPasswordForm({ email });
    setErrors((prev) => ({ ...prev, email: next.email }));
  };

  const sendCode = async () => {
    setErrors({});
    try {
      await forgotPassword({ email: email.trim() }).unwrap();
      setIsSent(true);
    } catch (err) {
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't send the code right now. Please try again.",
        ),
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched(true);

    const nextErrors = validateForgotPasswordForm({ email });
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    await sendCode();
  };

  if (isSent) {
    return (
      <div className="w-full font-sans">
        <div className="mb-7">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-ocean-teal">
            Check your email
          </p>
          <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Code sent
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
            If an account exists for{" "}
            <span className="font-semibold text-charcoal">
              {maskEmail(email.trim())}
            </span>
            , you&apos;ll receive a verification code shortly.
          </p>
        </div>

        <div className="space-y-3">
          <Link
            href={`/auth/verify?email=${encodeURIComponent(
              email.trim(),
            )}&flow=reset`}
            className="block rounded-2xl bg-deep-teal px-6 py-3 text-center text-sm font-medium text-warm-ivory shadow-sm transition-colors hover:bg-ocean-teal"
          >
            Enter code
          </Link>

          <Button
            type="button"
            variant="secondary"
            size="md"
            fullWidth
            loading={isSubmitting}
            loadingText="Resending..."
            onClick={sendCode}
          >
            Resend code
          </Button>
        </div>

        {errors.form && (
          <p role="alert" className="mt-3 text-xs font-medium text-error">
            {errors.form}
          </p>
        )}

        <p className="mt-5 text-center text-xs text-charcoal/60">
          Didn&apos;t get it? Check your spam folder or try again in a minute.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full font-sans">
      <div className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-ocean-teal">
          Forgot Password
        </p>
        <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
          Reset your password
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
          Enter the email linked to your account and we&apos;ll send you a
          verification code.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {errors.form && (
          <div
            role="alert"
            className="rounded-xl border border-error/40 bg-error-soft px-4 py-2.5 text-xs font-medium text-error"
          >
            {errors.form}
          </div>
        )}

        <Input
          id="forgot-email"
          name="email"
          type="email"
          label="Email address"
          autoComplete="email"
          disabled={isSubmitting}
          value={email}
          error={errors.email}
          onBlur={handleBlur}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="name@company.com"
        />

        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          loading={isSubmitting}
          loadingText="Sending code..."
          className="mt-2"
        >
          Send code
        </Button>

        <div className="border-t border-soft-mint/30 pt-4 text-center">
          <p className="text-sm text-charcoal/75">
            Remembered your password?{" "}
            <Link
              href="/auth/login"
              className="font-semibold text-ocean-teal transition-colors hover:text-deep-teal hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
