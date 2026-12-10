import {
  PaymentRequestErrors,
  PaymentRequestFormValues,
} from "@/types/paymentRequest";

export const PICTURE_RULES = {
  maxFiles: 5,
  maxBytes: 5 * 1024 * 1024,
  types: ["image/jpeg", "image/png", "image/webp"],
};

export const DURATION_RULES = {
  minHours: 1,
  maxHours: 720, // 30 days
};

export function validatePictureFiles(files: File[]): string | undefined {
  if (files.length > PICTURE_RULES.maxFiles)
    return `Add up to ${PICTURE_RULES.maxFiles} photos`;

  for (const file of files) {
    if (!PICTURE_RULES.types.includes(file.type))
      return "Photos must be JPG, PNG OR WebP.";
    if (file.size > PICTURE_RULES.maxBytes)
      return "Each photo must be under 5 MB.";
  }
}

export function validatePaymentRequest(
  v: PaymentRequestFormValues,
  options: { picturesRequired: boolean },
): PaymentRequestErrors {
  const errors: PaymentRequestErrors = {};

  const name = v.name.trim();
  if (name.length < 2) errors.name = "Enter what the buyer is paying for.";
  else if (name.length > 100)
    errors.name = "Keep the name under 100 characters.";

  const quantity = Number(v.quantity);
  if (!Number.isInteger(quantity) || quantity < 1)
    errors.quantity = "Quantity must be a whole number, a least 1.";

  const price = Number(v.unit_price);
  if (!Number.isInteger(price) || price < 1)
    errors.unit_price = "Enter a price in whole naira, at least #1";

  const trimmedDuration = v.duration.trim();
  const duration = Number(trimmedDuration);
  if (
    !trimmedDuration ||
    !Number.isInteger(duration) ||
    duration < DURATION_RULES.minHours
  ) {
    errors.duration = `Duration must be a whole number of at least ${DURATION_RULES.minHours} hour.`;
  } else if (duration > DURATION_RULES.maxHours) {
    errors.duration = `Duration cannot exceed ${DURATION_RULES.maxHours} hours.`;
  }

  if (options.picturesRequired && v.pictures.length === 0)
    errors.pictures = "Add at least one photo";

  return errors;
}

export function lineTotal(quantity: string, unitPrice: string): number {
  const q = Number(quantity);
  const p = Number(unitPrice);
  return Number.isInteger(q) && Number.isInteger(p) ? q * p : 0;
}
