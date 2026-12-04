import { REFERENCE_CODE_REGEX } from "@/config/constants";
import type{ OrderLookupValues, OrderTrackingErrors } from "@/types/order";


export function normalizeOrderReference(referenceCode: string): string {
    return referenceCode.trim().toUpperCase()
}
export function validateOrderReference (values: OrderLookupValues): OrderTrackingErrors {
    const errors: OrderTrackingErrors =  {}
    const normalized = normalizeOrderReference(values.referenceCode)

    if (!normalized) {
        errors.referenceCode = "Enter an order reference number to track."
    }else if(!REFERENCE_CODE_REGEX.test(normalized)) {
        errors.referenceCode = "Enter a valid reference format like PG-20420."
    }

    return errors
}