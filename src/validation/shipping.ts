import { PHONE_NUMBER_REGEX } from "@/config/constants";

export type ShippingValues = {
  courierName: string;
  phone: string;
};

export type ShippingErrors = Partial<Record<keyof ShippingValues, string>>;

export function validateShipping(v: ShippingValues): ShippingErrors {
  const errors: ShippingErrors = {};

  const name = v.courierName.trim();
  const phone = v.phone.trim();

  if (!name) errors.courierName = "Courier or rider name is required.";
  else if (name.length > 80)
    errors.courierName = "Keep this under 80 characters.";

  if (!phone) errors.phone = "Courier or rider phone is required.";
  else if (!PHONE_NUMBER_REGEX.test(phone))
    errors.phone = "Enter a valid Nigerian phone number.";

  return errors;
}