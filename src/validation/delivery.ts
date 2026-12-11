import { DELIVERY_CODE_LENGTH } from "@/config/delivery";

/** Returns an error message, or undefined when the code is fine. */
export function validateDeliveryCode(code: string): string | undefined {
  const value = code.trim();

  if (!value) return "Enter your delivery code.";
  if (!/^\d+$/.test(value)) return "The code can only contain numbers.";
  if (value.length !== DELIVERY_CODE_LENGTH) {
    return `The code must be ${DELIVERY_CODE_LENGTH} digits.`;
  }
  return undefined;
}