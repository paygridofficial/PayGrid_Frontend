import { EMAIL_REGEX } from "@/config/constants";
import type {
  ChangePasswordErrors,
  ChangePasswordFormValues,
  ForgotPasswordErrors,
  ForgotPasswordPayload,
  ResetPasswordErrors,
  ResetPasswordPayload,
} from "@/types/auth";

export function validateForgotPasswordForm(
  values: ForgotPasswordPayload
): ForgotPasswordErrors {
  const errors: ForgotPasswordErrors = {};
  const email = values.email.trim();

  if (!email) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

export function validateResetPasswordForm(
  values: ResetPasswordPayload
): ResetPasswordErrors {
  const errors: ResetPasswordErrors = {};

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

export function validateChangePasswordForm(
  values: ChangePasswordFormValues
): ChangePasswordErrors {
  const errors: ChangePasswordErrors = {};

  if (!values.currentPassword) {
    errors.currentPassword = "Current password is required.";
  }

  if (!values.newPassword) {
    errors.newPassword = "New password is required.";
  } else if (values.newPassword.length < 8) {
    errors.newPassword = "Password must be at least 8 characters.";
  } else if (values.newPassword === values.currentPassword) {
    errors.newPassword = "New password must be different from the current one.";
  }

  if (!values.confirmNewPassword) {
    errors.confirmNewPassword = "Please confirm your new password.";
  } else if (values.newPassword !== values.confirmNewPassword) {
    errors.confirmNewPassword = "Passwords do not match.";
  }

  return errors;
}