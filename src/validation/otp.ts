import type { VerifyOtpErrors } from "@/types/auth";

export const OTP_LENGTH = 6;

export function validateOtp(otp: string): VerifyOtpErrors {
  const errors: VerifyOtpErrors = {};
  const value = otp.trim();

  if (!value) {
    errors.otp = "Enter the verification code.";
  } else if (!/^\d+$/.test(value)) {
    errors.otp = "The code can only contain numbers.";
  } else if (value.length !== OTP_LENGTH) {
    errors.otp = `The code must be ${OTP_LENGTH} digits.`;
  }

  return errors;
}