"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { LoginErrors, LoginField, LoginPayload } from "@/types/auth";
import { validateLoginForm } from "@/validation/register";
import PasswordToggleButton from "@/components/ui/PasswordToggleButton";

const INITIAL_VALUES: LoginPayload = {
    email: "",
    password: "",
}

const Login = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<LoginPayload>(INITIAL_VALUES);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [touched, setTouched] = useState<{
    email?: boolean;
    password?: boolean;
  }>({});

  const handleFieldChange = (field: LoginField, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);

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
    setTouched({ email: true, password: true });

    const nextErrors = validateLoginForm(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      router.push("/dashboard");
    } catch {
      setErrors({
        form: "We couldn't connect to sign you in. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full font-sans">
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
        {errors.form && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-2xl border border-deep-teal/25 bg-pale-sage px-4 py-3 text-xs font-medium leading-relaxed text-deep-teal"
          >
            <svg
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-deep-teal"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-11.25a.75.75 0 011.5 0v4.5a.75.75 0 01-1.5 0v-4.5zm.75 8a1 1 0 100-2 1 1 0 000 2z"
                clipRule="evenodd"
              />
            </svg>
            <span>{errors.form}</span>
          </div>
        )}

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