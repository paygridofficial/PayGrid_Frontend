"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { RegisterErrors, RegisterPayload } from "@/types/auth";
import {
  normalizeRegisterPayload,
  validateRegisterForm,
} from "@/validation/register";
import PasswordToggleButton from "@/components/ui/PasswordToggleButton";
import { useRegisterMutation } from "@/store/api/authApi";
import { getApiErrorMessage } from "@/lib/errors";
import Toast from "@/components/ui/Toast";

const Register = () => {
  const router = useRouter();
  const [register, { isLoading: isSubmitting }] = useRegisterMutation();

  const [formData, setFormData] = useState<RegisterPayload>({
    name: "",
    email: "",
    phone_number: "",
    address: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof RegisterErrors, boolean>>
  >({});

  useEffect(() => {
    if (!successMessage) return;
    const timer = setTimeout(() => setSuccessMessage(null), 6000);
    return () => clearTimeout(timer);
  }, [successMessage]);

  const handleFieldChange = (field: keyof RegisterPayload, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

    if (touched[field] || errors[field]) {
      const nextErrors = validateRegisterForm(updated, acceptedTerms);
      setErrors((prev) => ({
        ...prev,
        [field]: nextErrors[field],
        form: undefined,
      }));
    }
  };

  const handleBlur = (field: keyof RegisterErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateRegisterForm(formData, acceptedTerms);
    setErrors((prev) => ({
      ...prev,
      [field]: nextErrors[field],
    }));
  };

  const handleTermsChange = (checked: boolean) => {
    setAcceptedTerms(checked);
    if (touched.terms || errors.terms) {
      const nextErrors = validateRegisterForm(formData, checked);
      setErrors((prev) => ({
        ...prev,
        terms: nextErrors.terms,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage(null);
    setTouched({
      name: true,
      email: true,
      phone_number: true,
      address: true,
      password: true,
      terms: true,
    });

    const nextErrors = validateRegisterForm(formData, acceptedTerms);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const payload = normalizeRegisterPayload(formData);

    try {
      const res = await register(payload).unwrap();
      const message =
        (res as { message?: string } | undefined)?.message ??
        "Account created! Check your email to verify your account.";
      setSuccessMessage(message);
      setTimeout(() => {
        router.push(`/auth/verify?email=${encodeURIComponent(payload.email)}`);
      }, 1200);
    } catch (err) {
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't create your account right now. Please try again."
        ),
      });
    }
  };

  const toastState = errors.form
    ? {
        open: true,
        variant: "error" as const,
        title: "Registration failed",
        message: errors.form,
        onClose: () => setErrors((prev) => ({ ...prev, form: undefined })),
      }
    : successMessage
      ? {
          open: true,
          variant: "success" as const,
          title: "Account created",
          message: successMessage,
          onClose: () => setSuccessMessage(null),
        }
      : {
          open: false,
          variant: "info" as const,
          title: undefined,
          message: null,
          onClose: () => {},
        };

  return (
    <div className="w-full font-sans">
      <Toast
        open={toastState.open}
        variant={toastState.variant}
        title={toastState.title}
        message={toastState.message}
        onClose={toastState.onClose}
      />

      <div className="mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-ocean-teal">
          Create Account
        </p>
        <h1 className="mt-1 font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
          Get started with Paygrid
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-charcoal/70">
          Set up your business profile to manage payments and receivables.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <Input
          id="register-name"
          name="name"
          type="text"
          label="Business name"
          autoComplete="organization"
          disabled={isSubmitting}
          value={formData.name}
          error={errors.name}
          onBlur={() => handleBlur("name")}
          onChange={(e) => handleFieldChange("name", e.target.value)}
          placeholder="Acme Ltd"
        />

        <Input
          id="register-email"
          name="email"
          type="email"
          label="Email address"
          autoComplete="email"
          disabled={isSubmitting}
          value={formData.email}
          error={errors.email}
          onBlur={() => handleBlur("email")}
          onChange={(e) => handleFieldChange("email", e.target.value)}
          placeholder="owner@acme.com"
        />

        <Input
          id="register-phone"
          name="phone_number"
          type="tel"
          inputMode="tel"
          label="Phone number"
          autoComplete="tel"
          disabled={isSubmitting}
          value={formData.phone_number}
          error={errors.phone_number}
          onBlur={() => handleBlur("phone_number")}
          onChange={(e) => handleFieldChange("phone_number", e.target.value)}
          placeholder="08012345678"
        />

        <Input
          id="register-address"
          name="address"
          type="text"
          label="Address"
          autoComplete="street-address"
          disabled={isSubmitting}
          value={formData.address}
          error={errors.address}
          onBlur={() => handleBlur("address")}
          onChange={(e) => handleFieldChange("address", e.target.value)}
          placeholder="12 Marina Street, Lagos"
        />

        <Input
          id="register-password"
          name="password"
          type={showPassword ? "text" : "password"}
          label="Password"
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
          placeholder="Create a password"
        />

        <div className="pt-0.5">
          <label className="inline-flex cursor-pointer select-none items-start gap-2.5 text-xs font-medium text-charcoal/80">
            <input
              type="checkbox"
              disabled={isSubmitting}
              checked={acceptedTerms}
              onChange={(e) => handleTermsChange(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-soft-mint accent-deep-teal focus:ring-2 focus:ring-soft-mint/40"
            />
            <span>
              I agree to Paygrid&apos;s{" "}
              <Link
                href="/terms"
                className="font-medium text-ocean-teal hover:underline"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="font-medium text-ocean-teal hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.terms && (
            <p className="mt-1 text-xs font-medium text-error">
              {errors.terms}
            </p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          loading={isSubmitting}
          loadingText="Creating account..."
          className="mt-1.5"
        >
          Create Account
        </Button>

        <div className="border-t border-soft-mint/30 pt-3 text-center">
          <p className="text-sm text-charcoal/75">
            Already have an account?{" "}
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

export default Register;