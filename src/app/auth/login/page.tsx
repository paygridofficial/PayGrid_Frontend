"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Toast from "@/components/ui/Toast";
import { LoginErrors, LoginField, LoginPayload } from "@/types/auth";
import { validateLoginForm } from "@/validation/register";
import { pauseGuestRedirect } from "@/components/providers/GuestGuard";
import PasswordToggleButton from "@/components/ui/PasswordToggleButton";
import { useLoginMutation } from "@/store/api/authApi";
import { getApiErrorMessage } from "@/lib/errors";
import { homeFor, isAdminRole } from "@/lib/roles";

const INITIAL_VALUES: LoginPayload = {
  email: "",
  password: "",
};

const Login = () => {
  const router = useRouter();
  const [login, { isLoading: isSubmitting }] = useLoginMutation();

  const [formData, setFormData] = useState<LoginPayload>(INITIAL_VALUES);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [touched, setTouched] = useState<{
    email?: boolean;
    password?: boolean;
  }>({});

  const handleFieldChange = (field: LoginField, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    if (successMessage) setSuccessMessage(null);

    if (touched[field] || errors[field]) {
      const nextErrors = validateLoginForm(updated);
      setErrors((prev) => ({
        ...prev,
        [field]: nextErrors[field],
        form: undefined,
      }));
    }
  };

  const handleBlur = (field: "email" | "password") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateLoginForm(formData);
    setErrors((prev) => ({
      ...prev,
      [field]: nextErrors[field],
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage(null);
    setTouched({ email: true, password: true });

    const nextErrors = validateLoginForm(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    pauseGuestRedirect(true);
    try {
      const res = await login(formData).unwrap();

      // Unverified vendors go straight to the verification screen
      // Admins go to their own workspace
      const destination = homeFor(res.user);
      const needsVerification =
        !isAdminRole(res.user.role) && !res.user.isKycComplete;

      setSuccessMessage(
        needsVerification
          ? "Login successful. Let's finish verifying your account."
          : "Login successful",
      );

      setTimeout(() => {
        pauseGuestRedirect(false);
        router.push(destination);
      }, 3000);
    } catch (err) {
      pauseGuestRedirect(false);
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't connect to sign you in. Please try again.",
        ),
      });
    }
  };

  const toastState = errors.form
    ? {
        open: true,
        variant: "error" as const,
        title: "Sign in failed",
        message: errors.form,
        onClose: () => setErrors((prev) => ({ ...prev, form: undefined })),
      }
    : successMessage
      ? {
          open: true,
          variant: "success" as const,
          title: "Welcome back",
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

      <div className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-ocean-teal">
          Account Sign In
        </p>
        <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
          Welcome back
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
          Sign in to track payments, obligations, and receivables.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="login-email"
          name="email"
          type="email"
          label="Email address"
          autoComplete="email"
          disabled={isSubmitting}
          value={formData.email}
          error={errors.email}
          onBlur={() => handleBlur("email")}
          onChange={(e) => handleFieldChange("email", e.target.value)}
          placeholder="name@company.com"
        />

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-xs font-medium text-charcoal/60">
              {/* Keeps right-aligned forgot link aligned cleanly above the input */}
            </span>
            <Link
              href="/auth/forgot-password"
              className="rounded text-xs font-medium text-ocean-teal transition-colors hover:text-deep-teal hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-mint"
            >
              Forgot password?
            </Link>
          </div>

          <Input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            label="Password"
            autoComplete="current-password"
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
            placeholder="Enter your password"
            containerClassName="-mt-5"
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          loading={isSubmitting}
          loadingText="Signing in..."
          className="mt-2"
        >
          Sign In
        </Button>

        <div className="border-t border-soft-mint/30 pt-4 text-center">
          <p className="text-sm text-charcoal/75">
            New to Paygrid?{" "}
            <Link
              href="/auth/register"
              className="font-semibold text-ocean-teal transition-colors hover:text-deep-teal hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
