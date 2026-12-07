import { EMAIL_REGEX, PHONE_NUMBER_REGEX } from "@/config/constants";
import { PayFormErrors, PayFormValues } from "@/types/buyer";

export function validatePayForm(values: PayFormValues): PayFormErrors {
  const errors: PayFormErrors = {};

  const name = values.name.trim();
  if (name.length < 2) errors.name = "Enter your full name.";
  else if (name.length > 80)
    errors.name = "Keep your name under 80 characters.";

  const email = values.email.trim();
  if (!email) errors.email = "Enter your email address.";
  else if (!EMAIL_REGEX.test(email))
    errors.email = "Enter a valid email address.";

  const phone_number = values.phone_number.trim();
  if (!phone_number) errors.phone_number = "Enter your email address.";
  else if (!PHONE_NUMBER_REGEX.test(phone_number))
    errors.phone_number = "Enter a valid phone number.";

  return errors;
}
