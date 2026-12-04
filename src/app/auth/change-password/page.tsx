"use client";

import React, { useState } from "react";
import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Toast from "@/components/ui/Toast";
import PasswordToggleButton from "@/components/ui/PasswordToggleButton";
import {
  ChangePasswordErrors,
  ChangePasswordField,
  ChangePasswordFormValues,
} from "@/types/auth";
import { validateChangePasswordForm } from "@/validation/password";
import { useChangePasswordMutation } from "@/store/api/authApi";
import { getApiErrorMessage } from "@/lib/errors";

const INITIAL_VALUES: ChangePasswordFormValues = {
  currentPassword: "",
  newPassword: "",
  confirmNewPassword: "",
};

const ChangePassword = () => {
  const [changePassword, { isLoading: isSubmitting }] =
    useChangePasswordMutation();

  const [formData, setFormData] =
    useState<ChangePasswordFormValues>(INITIAL_VALUES);
  const [showPasswords, setShowPasswords] = useState(false);
  const [errors, setErrors] = useState<ChangePasswordErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<ChangePasswordField, boolean>>
  >({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleFieldChange = (field: ChangePasswordField, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    if (successMessage) setSuccessMessage(null);

    const next = validateChangePasswordForm(updated);
    setErrors((prev) => ({
      currentPassword:
        touched.currentPassword || prev.currentPassword
          ? next.currentPassword
          : undefined,
      newPassword:
        touched.newPassword || prev.newPassword ? next.newPassword : undefined,
      confirmNewPassword:
        touched.confirmNewPassword || prev.confirmNewPassword
          ? next.confirmNewPassword
          : undefined,
      form: undefined,
    }));
  };

  const handleBlur = (field: ChangePasswordField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const next = validateChangePasswordForm(formData);
    setErrors((prev) => ({ ...prev, [field]: next[field] }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccessMessage(null);
    setTouched({
      currentPassword: true,
      newPassword: true,
      confirmNewPassword: true,
    });

    const nextErrors = validateChangePasswordForm(formData);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    try {
      const res = await changePassword({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      }).unwrap();

      setSuccessMessage(res.message || "Password changed successfully.");
      setFormData(INITIAL_VALUES);
      setTouched({});
    } catch (err) {
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't change your password right now. Please try again."
        ),
      });
    }
  };

  const toastState = errors.form
    ? {
        open: true,
        variant: "error" as const,
        title: "Password not changed",
        message: errors.form,
        onClose: () => setErrors((prev) => ({ ...prev, form: undefined })),
      }
    : successMessage
      ? {
          open: true,
          variant: "success" as const,
          title: "Password updated",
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

  const toggle = (
    <PasswordToggleButton
      visible={showPasswords}
      disabled={isSubmitting}
      onToggle={() => setShowPasswords((prev) => !prev)}
    />
  );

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
          Account Security
        </p>
        <h1 className="mt-1.5 font-heading text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
          Change your password
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">
          Enter your current password, then choose a new one.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="change-current-password"
          name="currentPassword"
          type={showPasswords ? "text" : "password"}
          label="Current password"
          autoComplete="current-password"
          disabled={isSubmitting}
          value={formData.currentPassword}
          error={errors.currentPassword}
          rightAddon={toggle}
          onBlur={() => handleBlur("currentPassword")}
          onChange={(e) => handleFieldChange("currentPassword", e.target.value)}
          placeholder="Enter your current password"
        />

        <Input
          id="change-new-password"
          name="newPassword"
          type={showPasswords ? "text" : "password"}
          label="New password"
          hint="At least 8 characters"
          autoComplete="new-password"
          disabled={isSubmitting}
          value={formData.newPassword}
          error={errors.newPassword}
          onBlur={() => handleBlur("newPassword")}
          onChange={(e) => handleFieldChange("newPassword", e.target.value)}
          placeholder="Create a new password"
        />

        <Input
          id="change-confirm-password"
          name="confirmNewPassword"
          type={showPasswords ? "text" : "password"}
          label="Confirm new password"
          autoComplete="new-password"
          disabled={isSubmitting}
          value={formData.confirmNewPassword}
          error={errors.confirmNewPassword}
          onBlur={() => handleBlur("confirmNewPassword")}
          onChange={(e) =>
            handleFieldChange("confirmNewPassword", e.target.value)
          }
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
          Change password
        </Button>

        <div className="border-t border-soft-mint/30 pt-4 text-center">
          <p className="text-sm text-charcoal/75">
            Forgot your current password?{" "}
            <Link
              href="/auth/forgot-password"
              className="font-semibold text-ocean-teal transition-colors hover:text-deep-teal hover:underline"
            >
              Reset it
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default ChangePassword;