"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import PasswordToggleButton from "@/components/ui/PasswordToggleButton";
import {
  ResetPasswordErrors,
  ResetPasswordField,
  ResetPasswordPayload,
} from "@/types/auth";
import { validateResetPasswordForm } from "@/validation/password";

const INITIAL_VALUES: ResetPasswordPayload = {
  password: "",
  confirmPassword: "",
};

const ResetPasswordForm = () => {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [formData, setFormData] =
    useState<ResetPasswordPayload>(INITIAL_VALUES);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<ResetPasswordErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<ResetPasswordField, boolean>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleFieldChange = (field: ResetPasswordField, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (touched[field] || errors[field] || touched.confirmPassword) {
      const next = validateResetPasswordForm(updated);
      setErrors((prev) => ({
        ...prev,
        password: touched.password || errors.password ? next.password : undefined,
        confirmPassword: touched.confirmPassword ? next.confirmPassword : undefined,
        form: undefined,
      }));
    }
  };

  const handleBlur = (field: ResetPasswordField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const next = validateResetPasswordForm(formData);
    setErrors((prev) => ({ ...prev, [field]: next[field] }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({ password: true, confirmPassword: true });

    const nextErrors = validateResetPasswordForm(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      // Replace with your reset-password endpoint:
      // const response = await fetch("/api/auth/reset-password", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ token, password: formData.password }),
      // });
      // if (!response.ok) {
      //   const data = await response.json().catch(() => null);
      //   setErrors({ form: data?.message ?? "This reset link is invalid or has expired." });
      //   return;
      // }

      await new Promise((resolve) => setTimeout(resolve, 600));
      setIsDone(true);
    } catch {
      setErrors({
        form: "We couldn't reset your password right now. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // No token in the URL
  if (!token) {
    return (
      <div className="w-full font-sans">
        <div className="mb-7">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-ocean-teal">
            Reset Password
          </p>
          <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Invalid reset link
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
            This link is missing or has expired. Request a new one to continue.
          </p>
        </div>

        <Link
          href="/auth/forgot-password"
          className="block rounded-2xl bg-deep-teal px-6 py-3 text-center text-sm font-medium text-warm-ivory shadow-sm transition-colors hover:bg-ocean-teal"
        >
          Request a new link
        </Link>
      </div>
    );
  }

  // Success
  if (isDone) {
    return (
      <div className="w-full font-sans">
        <div className="mb-7">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-ocean-teal">
            All done
          </p>
          <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            Password updated
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
            Your password has been changed. You can now sign in with your new
            password.
          </p>
        </div>

        <Link
          href="/auth/login"
          className="block rounded-2xl bg-deep-teal px-6 py-3 text-center text-sm font-medium text-warm-ivory shadow-sm transition-colors hover:bg-ocean-teal"
        >
          Continue to sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full font-sans">
      <div className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-ocean-teal">
          Reset Password
        </p>
        <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
          Set a new password
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
          Choose a strong password you haven&apos;t used before.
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
          id="reset-password"
          name="password"
          type={showPassword ? "text" : "password"}
          label="New password"
          hint="At least 8 characters"
          autoComplete="new-password"
          disabled={isSubmitting}
          value={formData.password}
          error={errors.password}
          rightAddon={
            <PasswordToggleButton
              visible={showPassword}
              disabled={isSubmitting}
              onToggle={() => setShowPassword((prev) => !prev)}
            />
          }
          onBlur={() => handleBlur("password")}
          onChange={(e) => handleFieldChange("password", e.target.value)}
          placeholder="Create a new password"
        />

        <Input
          id="reset-confirm-password"
          name="confirmPassword"
          type={showPassword ? "text" : "password"}
          label="Confirm new password"
          autoComplete="new-password"
          disabled={isSubmitting}
          value={formData.confirmPassword}
          error={errors.confirmPassword}
          onBlur={() => handleBlur("confirmPassword")}
          onChange={(e) => handleFieldChange("confirmPassword", e.target.value)}
          placeholder="Re-enter your new password"
        />

        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          loading={isSubmitting}
          loadingText="Updating password..."
          className="mt-2"
        >
          Reset password
        </Button>

        <div className="border-t border-soft-mint/30 pt-4 text-center">
          <p className="text-sm text-charcoal/75">
            Back to{" "}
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

// useSearchParams needs a Suspense boundary in the Next.js App Router
const ResetPassword = () => (
  <Suspense fallback={null}>
    <ResetPasswordForm />
  </Suspense>
);

export default ResetPassword;