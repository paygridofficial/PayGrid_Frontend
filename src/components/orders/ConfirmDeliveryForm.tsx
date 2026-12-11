"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import TrackStepShell from "./TrackStepShell";
import TrackLoader from "./TrackLoader";
import { FormError, TrackButton, TrackField } from "./TrackField";
import { CONFIRMABLE_STATUSES, DELIVERY_CODE_LENGTH } from "@/config/delivery";
import { getApiErrorMessage } from "@/lib/errors";
import { formatNaira } from "@/lib/format";
import {
  getErrorStatus,
  parseTrackedOrder,
  trackStepUrl,
  trackedOrderKey,
} from "@/lib/orderTracking";
import { useHydrated } from "@/lib/useHydrated";
import { useSessionStorageValue } from "@/lib/useSessionStorageValue";
import { applyDeliveryConfirmedToOrder } from "@/mappers/order";
import { useConfirmDeliveryMutation } from "@/store/api/ordersApi";
import { validateDeliveryCode } from "@/validation/delivery";

export default function ConfirmDeliveryForm({
  trackingId,
}: {
  trackingId: string;
}) {
  const router = useRouter();
  const hydrated = useHydrated();
  const raw = useSessionStorageValue(trackedOrderKey(trackingId));
  const order = useMemo(() => parseTrackedOrder(raw), [raw]);

  const [confirmDelivery, { isLoading }] = useConfirmDeliveryMutation();

  const [code, setCode] = useState("");
  const [understood, setUnderstood] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | undefined>();
  const [done, setDone] = useState<{ message: string; amount: number } | null>(
    null,
  );

  const orderUrl = `/orders/track/${encodeURIComponent(trackingId)}`;
  const canConfirm = order ? CONFIRMABLE_STATUSES.includes(order.status) : false;

  // No saved order in this tab: start again. Order not open to confirmation: go back to it.
  useEffect(() => {
    if (!hydrated || done) return;
    if (!order) router.replace(trackStepUrl("", trackingId));
    else if (!canConfirm) router.replace(orderUrl);
  }, [hydrated, done, order, canConfirm, orderUrl, trackingId, router]);

  if (done) {
    return (
      <TrackStepShell
        backHref={orderUrl}
        title="Delivery Confirmed"
        subtitle={done.message}
      >
        <p className="rounded-2xl bg-success-soft/70 px-5 py-4 text-center text-sm font-medium text-success">
          {formatNaira(done.amount)} has been released to the vendor.
        </p>
        <div className="mt-6">
          <TrackButton type="button" onClick={() => router.push(orderUrl)}>
            View Order
          </TrackButton>
        </div>
      </TrackStepShell>
    );
  }

  if (!hydrated || !order || !canConfirm) return <TrackLoader />;

  const handleChange = (value: string) => {
    setCode(value.replace(/\D/g, "").slice(0, DELIVERY_CODE_LENGTH));
    setError(undefined);
    setFormError(undefined);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    const message = validateDeliveryCode(code);
    if (message) {
      setError(message);
      return;
    }
    if (!understood) return;

    try {
      const result = await confirmDelivery({
        reference: order.reference,
        delivery_code: code,
      }).unwrap();

      // The verification code is single-use, so update the saved order here
      // instead of fetching it again.
      try {
        sessionStorage.setItem(
          trackedOrderKey(trackingId),
          JSON.stringify(applyDeliveryConfirmedToOrder(order)),
        );
      } catch {
        // storage unavailable: the order page will ask the buyer to start again
      }
      setDone(result);
    } catch (err) {
      setFormError(
        getApiErrorMessage(
          err,
          getErrorStatus(err) === 429
            ? "Too many wrong attempts on this order. Please try again in 1 hour."
            : "We couldn't confirm delivery. Please check your code and try again.",
        ),
      );
    }
  };

  return (
    <TrackStepShell
      backHref={orderUrl}
      title="Confirm Delivery"
      subtitle="Enter the 6 digit delivery code we emailed you after payment. This releases your payment to the vendor."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <p className="rounded-2xl bg-pale-sage/70 px-5 py-3.5 text-sm text-charcoal">
          Order{" "}
          <span className="font-semibold text-ocean-teal">
            {order.reference}
          </span>{" "}
          · {order.itemName} · {formatNaira(order.amount)}
        </p>

        <div>
          <FormError message={formError} />
          <TrackField
            id="delivery-code"
            name="delivery_code"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            aria-label="Delivery code"
            maxLength={DELIVERY_CODE_LENGTH}
            value={code}
            error={error}
            disabled={isLoading}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="000000"
            className="text-center text-lg font-semibold tracking-[0.55em] placeholder:font-normal"
          />
        </div>

        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-charcoal">
          <input
            type="checkbox"
            checked={understood}
            disabled={isLoading}
            onChange={(e) => setUnderstood(e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-ocean-teal"
          />
          <span>
            I have received my order and checked that it is what I ordered. I
            understand this can&apos;t be undone.
          </span>
        </label>

        <TrackButton
          type="submit"
          loading={isLoading}
          loadingText="Confirming…"
          disabled={code.length !== DELIVERY_CODE_LENGTH || !understood}
        >
          Confirm Delivery
        </TrackButton>
      </form>
    </TrackStepShell>
  );
}