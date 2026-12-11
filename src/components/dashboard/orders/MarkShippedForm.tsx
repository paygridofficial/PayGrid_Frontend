"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { getApiErrorMessage } from "@/lib/errors";
import {
  validateShipping,
  type ShippingErrors,
  type ShippingValues,
} from "@/validation/shipping";
import { useMarkShippedMutation } from "@/store/api/vendorOrderApi";

type Errors = ShippingErrors & { form?: string };

export default function MarkShippedForm({
  id,
  deliveryDays,
}: {
  id: string;
  deliveryDays: number | null;
}) {
  const [markShipped, { isLoading }] = useMarkShippedMutation();
  const [values, setValues] = useState<ShippingValues>({
    courierName: "",
    phone: "",
    trackingNumber: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  const setField = (field: keyof ShippingValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateShipping(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      await markShipped({
        id,
        courierName: values.courierName.trim() || undefined,
        phone: values.phone.trim() || undefined,
        trackingNumber: values.trackingNumber.trim() || undefined,
      }).unwrap();
      // The order is refetched automatically and this form is replaced.
    } catch (err) {
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't mark this order as shipped. Please try again.",
        ),
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <p className="text-sm text-charcoal/75">
        Marking an order as shipped starts the delivery countdown
        {deliveryDays !== null
          ? ` (${deliveryDays} ${deliveryDays === 1 ? "day" : "days"})`
          : ""}
        . Shipping details are optional, but they help your case if the buyer
        reports a problem.
      </p>

      {errors.form && (
        <div
          role="alert"
          className="rounded-xl border border-error/40 bg-error-soft px-4 py-2.5 text-xs font-medium text-error"
        >
          {errors.form}
        </div>
      )}

      <Input
        id="ship-courier"
        name="courierName"
        label="Courier or rider name (optional)"
        value={values.courierName}
        error={errors.courierName}
        disabled={isLoading}
        onChange={(e) => setField("courierName", e.target.value)}
        placeholder="GIG Logistics"
      />
      <Input
        id="ship-phone"
        name="phone"
        type="tel"
        label="Courier or rider phone (optional)"
        value={values.phone}
        error={errors.phone}
        disabled={isLoading}
        onChange={(e) => setField("phone", e.target.value)}
        placeholder="08012345678"
      />
      <Input
        id="ship-tracking"
        name="trackingNumber"
        label="Waybill or tracking number (optional)"
        value={values.trackingNumber}
        error={errors.trackingNumber}
        disabled={isLoading}
        onChange={(e) => setField("trackingNumber", e.target.value)}
      />

      <Button
        type="submit"
        variant="primary"
        size="md"
        loading={isLoading}
        loadingText="Saving…"
      >
        Mark as shipped
      </Button>
    </form>
  );
}
