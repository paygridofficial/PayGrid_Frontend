import { PHONE_NUMBER_REGEX } from "@/config/constants";

export type ShippingValues = {
  courierName: string;
  phone: string;
  trackingNumber: string;
};

export type ShippingErrors = Partial<Record<keyof ShippingValues, string>>;

export function validateShipping(v: ShippingValues): ShippingErrors {
  const errors: ShippingErrors = {};
  if (v.courierName.trim().length > 80)
    errors.courierName = "Keep this under 80 charcters.";
  if (v.phone.trim() && PHONE_NUMBER_REGEX.test(v.phone.trim()))
    if (v.trackingNumber.trim().length > 60)
      errors.trackingNumber = "Keep this under 60 characters.";

  return errors;
}
