import { EMAIL_REGEX, PHONE_NUMBER_REGEX } from "@/config/constants";

export const MAX_PHOTOS = 5;
export const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB each
export const ACCEPTED_PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

export type DisputeFormValues = {
  email: string;
  phone: string;
  reason: string;
  description: string;
};

export type DisputeFormErrors = Partial<
  Record<keyof DisputeFormValues | "photos", string>
>;

export const cleanPhone = (value: string) => value.replace(/[\s-]/g, "");

export function validateDispute(values: DisputeFormValues): DisputeFormErrors {
  const errors: DisputeFormErrors = {};
  const email = values.email.trim();
  const phone = cleanPhone(values.phone);

  if (!email) {
    errors.email = "Enter the email address used for this purchase.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!phone) {
    errors.phone = "Enter a phone number PayGrid can call.";
  } else if (!PHONE_NUMBER_REGEX.test(phone)) {
    errors.phone = "Enter a valid phone number, e.g. 08012345678.";
  }

  if (!values.reason) {
    errors.reason = "Choose a reason for the dispute.";
  }

  const description = values.description.trim();
  if (!description) {
    errors.description = "Tell us what went wrong.";
  } else if (description.length < 10) {
    errors.description =
      "Please add a little more detail (at least 10 characters).";
  }

  return errors;
}

/** Adds new photos to the current list, skipping any that break the rules. */
export function addPhotos(
  current: File[],
  incoming: File[],
): { photos: File[]; error?: string } {
  const photos = [...current];
  let error: string | undefined;

  for (const file of incoming) {
    if (!ACCEPTED_PHOTO_TYPES.includes(file.type)) {
      error = "Photos must be JPG, PNG or WebP.";
      continue;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      error = "Each photo must be 5 MB or smaller.";
      continue;
    }
    if (photos.length >= MAX_PHOTOS) {
      error = `You can upload up to ${MAX_PHOTOS} photos.`;
      break;
    }
    photos.push(file);
  }

  return { photos, error };
}

export type ReplyErrors = { message?: string };

export function validateReply(message: string): ReplyErrors {
  const text = message.trim();
  if (text.length < 10) return { message: "Write at least 10 characters." };
  if (text.length > 1000)
    return { message: "Keep your reply under 1000 characters." };

  return {};
}
