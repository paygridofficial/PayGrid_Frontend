import { EMAIL_REGEX, PHONE_NUMBER_REGEX } from "@/config/constants";
import type { LoginErrors, LoginPayload, RegisterErrors, RegisterPayload } from "@/types/auth";

export function normalizeRegisterPayload(values: RegisterPayload): RegisterPayload {
    return {
        name: values.name.trim(),
        email: values.email.trim(),
        phone_number: values.phone_number.replace(/\s+/g, ""),
        address: values.address.trim(),
        password: values.password
    }
}

export function validateRegisterForm(values: RegisterPayload, acceptedTerms: boolean): RegisterErrors {
    const errors: RegisterErrors = {};
    const normalized = normalizeRegisterPayload(values)

    if (!normalized.name) {
        errors.name = "Business name is required.";
    }else if (normalized.name.length < 2) {
        errors.name = "Enter at least 2 characters."
    }

    if (!normalized.email) {
        errors.email = "Email address is required."
    }else if (!EMAIL_REGEX.test(normalized.email)) {
        errors.email = "Enter a valid email address"
    }

    if (!normalized.phone_number) {
        errors.phone_number = "Phone number is required."
    }else if (!PHONE_NUMBER_REGEX.test(normalized.phone_number)) {
        errors.phone_number = "Enter a valid phone number (e.g. 08012345678)."
    }

    if (!normalized.address) {
        errors.address = "Address is required."
    }else if (normalized.address.length < 5) {
        errors.address = "Enter a complete street address"
    }

    if (!normalized.password) {
        errors.password = "Password is required."
    }else if (normalized.password.length < 5) {
        errors.password = "Password must be at least 8 characters."
    }

    if (!acceptedTerms) {
        errors.terms = "You must accept the terms and privacy policy."
    }

    return errors
}

export function normalizeLoginPayload(values: LoginPayload): LoginPayload {
  return {
    email: values.email.trim(),
    password: values.password,
    rememberMe: Boolean(values.rememberMe),
  };
}

export function validateLoginForm(values: LoginPayload): LoginErrors {
  const errors: LoginErrors = {};
  const trimmedEmail = values.email.trim();

  if (!trimmedEmail) {
    errors.email = "Email address is required.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}