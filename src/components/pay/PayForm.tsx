"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { getApiErrorMessage } from "@/lib/errors";
import { isTrustedCheckoutUrl } from "@/lib/safeRedirect";
import { saveBuyerEmail } from "@/lib/buyerEmail";
import { useStartPaymentMutation } from "@/store/api/transactionsApi";
import { validatePayForm } from "@/validation/pay";
import { type PayFormErrors, type PayFormValues } from "@/types/buyer";

type Errors = PayFormErrors & { form?: string };

export default function PayForm({
  reference,
  disabled,
}: {
  reference: string; // the payment link's reference
  disabled?: boolean; // for expired or already paid links
}) {
  const [startPayment, { isLoading }] = useStartPaymentMutation();
  const [values, setValues] = useState<PayFormValues>({
    name: "",
    email: "",
    phone_number: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [redirecting, setRedirecting] = useState(false);

  const busy = isLoading || redirecting;

  const setField = (field: keyof PayFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;

    const nextErrors = validatePayForm(values);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    try {
      const started = await startPayment({
        reference,
        name: values.name.trim(),
        email: values.email.trim(),
        phone_number: values.phone_number.trim(),
      }).unwrap();

      if (!isTrustedCheckoutUrl(started.checkoutUrl)) {
        setErrors({
          form: "We couldn't open the payment page safely. Please try again.",
        });
        return;
      }

      // Remember the buyer's email so order tracking can use it later.
      saveBuyerEmail(values.email);

      // Remember this attempt's reference so the return page can check it.
      try {
        sessionStorage.setItem(
          `paygrid:tx:${reference}`,
          started.transactionReference,
        );
      } catch {
        // storage unavailable: the return page falls back to the URL
      }

      setRedirecting(true); // keeps the button locked until the page changes
      window.location.assign(started.checkoutUrl);
    } catch (err) {
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't start your payment. Please try again.",
        ),
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errors.form && (
        <div
          role="alert"
          className="rounded-xl border border-error/40 bg-error-soft px-4 py-2.5 text-xs font-medium text-error"
        >
          {errors.form}
        </div>
      )}

      <Input
        id="pay-name"
        name="name"
        type="text"
        label="Your name"
        autoComplete="name"
        value={values.name}
        error={errors.name}
        disabled={busy || disabled}
        onChange={(e) => setField("name", e.target.value)}
        placeholder="Amaka Obi"
      />

      <Input
        id="pay-email"
        name="email"
        type="email"
        label="Email address"
        autoComplete="email"
        value={values.email}
        error={errors.email}
        disabled={busy || disabled}
        onChange={(e) => setField("email", e.target.value)}
        placeholder="you@example.com"
      />
      <Input
        id="pay-phone"
        name="phone_number"
        type="tel"
        label="Phone number"
        autoComplete="tel"
        value={values.phone_number}
        error={errors.phone_number}
        disabled={busy || disabled}
        onChange={(e) => setField("phone_number", e.target.value)}
        placeholder="07022553912"
      />

      <Button
        type="submit"
        variant="primary"
        size="md"
        fullWidth
        loading={busy}
        loadingText={
          redirecting ? "Opening secure checkout…" : "Starting payment…"
        }
        disabled={disabled}
      >
        Pay now
      </Button>

      <p className="text-center text-xs text-charcoal/60">
        You&apos;ll complete payment on Kora&apos;s secure checkout page.
      </p>
    </form>
  );
}