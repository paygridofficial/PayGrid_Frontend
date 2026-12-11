"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, X } from "lucide-react";
import TrackStepShell from "./TrackStepShell";
import TrackLoader from "./TrackLoader";
import { FormError, TrackButton, TrackField } from "./TrackField";
import { DISPUTABLE_STATUSES, DISPUTE_REASONS } from "@/config/dispute";
import { getApiErrorMessage } from "@/lib/errors";
import {
  parseTrackedOrder,
  trackStepUrl,
  trackedOrderKey,
} from "@/lib/orderTracking";
import { useHydrated } from "@/lib/useHydrated";
import { useSessionStorageValue } from "@/lib/useSessionStorageValue";
import { applyDisputeToOrder } from "@/mappers/order";
import { useCreateDisputeMutation } from "@/store/api/ordersApi";
import {
  ACCEPTED_PHOTO_TYPES,
  MAX_PHOTOS,
  addPhotos,
  cleanPhone,
  validateDispute,
  type DisputeFormErrors,
} from "@/validation/dispute";

const fieldBase =
  "w-full rounded-2xl border bg-white px-5 text-base text-charcoal transition-all placeholder:text-charcoal/40 focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

const fieldTone = (hasError: boolean) =>
  hasError
    ? "border-error focus:border-error focus:ring-error/25"
    : "border-soft-mint focus:border-ocean-teal focus:ring-soft-mint/35";

const labelClass = "mb-2 block text-sm font-semibold text-charcoal";

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-xs font-medium text-error">
      {message}
    </p>
  );
}

function PhotoThumb({
  photo,
  disabled,
  onRemove,
}: {
  photo: File;
  disabled: boolean;
  onRemove: () => void;
}) {
  const [src, setSrc] = useState<string | undefined>();

  // Reads the chosen file so the buyer can see the photo before sending it
  useEffect(() => {
    const reader = new FileReader();
    reader.onload = () =>
      setSrc(typeof reader.result === "string" ? reader.result : undefined);
    reader.readAsDataURL(photo);
    return () => {
      reader.onload = null;
    };
  }, [photo]);

  return (
    <li className="relative overflow-hidden rounded-2xl border border-charcoal/10 bg-white">
      <div className="aspect-square w-full bg-pale-sage/60">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={`Preview of ${photo.name}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full animate-pulse bg-charcoal/8"
          />
        )}
      </div>
      <p className="truncate px-3 py-2 text-xs text-charcoal/70">{photo.name}</p>
      <button
        type="button"
        onClick={onRemove}
        disabled={disabled}
        aria-label={`Remove ${photo.name}`}
        className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-charcoal/70 text-white transition-colors hover:bg-error focus-visible:ring-2 focus-visible:ring-soft-mint focus-visible:outline-none disabled:opacity-60"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </li>
  );
}

export default function DisputeForm({ trackingId }: { trackingId: string }) {
  const router = useRouter();
  const hydrated = useHydrated();
  const raw = useSessionStorageValue(trackedOrderKey(trackingId));
  const order = useMemo(() => parseTrackedOrder(raw), [raw]);

  // Set once the dispute is saved, so the guard below doesn't fight the navigation.
  const navigatingRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [createDispute, { isLoading }] = useCreateDisputeMutation();

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);
  const [errors, setErrors] = useState<DisputeFormErrors>({});
  const [formError, setFormError] = useState<string | undefined>();

  const orderUrl = `/orders/track/${encodeURIComponent(trackingId)}`;
  const canDispute = order ? DISPUTABLE_STATUSES.includes(order.status) : false;

  // No saved order in this tab: start again. Order not open to a dispute: go back to it.
  useEffect(() => {
    if (!hydrated || navigatingRef.current) return;
    if (!order) router.replace(trackStepUrl("", trackingId));
    else if (!canDispute) router.replace(orderUrl);
  }, [hydrated, order, canDispute, orderUrl, trackingId, router]);

  if (!hydrated || !order || !canDispute) return <TrackLoader />;

  const clearError = (key: keyof DisputeFormErrors) => {
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setFormError(undefined);
  };

  const handlePhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    const incoming = Array.from(e.target.files ?? []);
    e.target.value = ""; // lets the same file be chosen again later
    if (!incoming.length) return;

    const result = addPhotos(photos, incoming);
    setPhotos(result.photos);
    setErrors((prev) => ({ ...prev, photos: result.error }));
    setFormError(undefined);
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    clearError("photos");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    const found = validateDispute({ email, phone, reason, description });
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }

    try {
      const result = await createDispute({
        reference: order.reference,
        email: email.trim(),
        phone: cleanPhone(phone),
        reason,
        description: description.trim(),
        photos,
      }).unwrap();

      navigatingRef.current = true;

      // The verification code is single-use, so update the saved order here
      // instead of fetching it again.
      try {
        sessionStorage.setItem(
          trackedOrderKey(trackingId),
          JSON.stringify(applyDisputeToOrder(order, result.dispute)),
        );
      } catch {
        // storage unavailable: the order page will ask the buyer to start again
      }
      router.push(orderUrl);
    } catch (err) {
      navigatingRef.current = false;
      setFormError(
        getApiErrorMessage(
          err,
          "We couldn't submit your dispute. Please check your details and try again.",
        ),
      );
    }
  };

  return (
    <TrackStepShell
      backHref={orderUrl}
      title="Raise a Dispute"
      subtitle="Tell us what went wrong with your order. The vendor's payout is paused while PayGrid reviews it."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <FormError message={formError} />

        <p className="rounded-2xl bg-pale-sage/70 px-5 py-3.5 text-sm text-charcoal">
          Order{" "}
          <span className="font-semibold text-ocean-teal">
            {order.reference}
          </span>{" "}
          · {order.itemName}
        </p>

        <TrackField
          id="dispute-email"
          name="email"
          type="email"
          label="Email address"
          autoComplete="email"
          value={email}
          error={errors.email}
          disabled={isLoading}
          onChange={(e) => {
            setEmail(e.target.value);
            clearError("email");
          }}
          placeholder="The email you used to pay"
        />

        <TrackField
          id="dispute-phone"
          name="phone"
          type="tel"
          label="Phone number"
          autoComplete="tel"
          value={phone}
          error={errors.phone}
          disabled={isLoading}
          onChange={(e) => {
            setPhone(e.target.value);
            clearError("phone");
          }}
          placeholder="08012345678"
        />
        <p className="-mt-3 text-xs text-charcoal/60">
          A number PayGrid can call to investigate. Only PayGrid sees it.
        </p>

        <div>
          <label htmlFor="dispute-reason" className={labelClass}>
            Reason
          </label>
          <select
            id="dispute-reason"
            name="reason"
            value={reason}
            disabled={isLoading}
            aria-invalid={Boolean(errors.reason)}
            aria-describedby={errors.reason ? "dispute-reason-error" : undefined}
            onChange={(e) => {
              setReason(e.target.value);
              clearError("reason");
            }}
            className={`h-15.5 ${fieldBase} ${fieldTone(Boolean(errors.reason))} ${
              reason ? "" : "text-charcoal/40"
            }`}
          >
            <option value="" disabled>
              Choose a reason
            </option>
            {DISPUTE_REASONS.map((item) => (
              <option key={item.value} value={item.value} className="text-charcoal">
                {item.label}
              </option>
            ))}
          </select>
          <ErrorText id="dispute-reason-error" message={errors.reason} />
        </div>

        <div>
          <label htmlFor="dispute-description" className={labelClass}>
            What happened?
          </label>
          <textarea
            id="dispute-description"
            name="description"
            rows={5}
            value={description}
            disabled={isLoading}
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "dispute-description-error" : undefined
            }
            onChange={(e) => {
              setDescription(e.target.value);
              clearError("description");
            }}
            placeholder="Describe the problem in as much detail as you can."
            className={`min-h-36 resize-y py-4 ${fieldBase} ${fieldTone(
              Boolean(errors.description),
            )}`}
          />
          <ErrorText id="dispute-description-error" message={errors.description} />
        </div>

        <div>
          <p className={labelClass}>
            Photos <span className="font-normal text-charcoal/60">(optional)</span>
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED_PHOTO_TYPES.join(",")}
            multiple
            hidden
            onChange={handlePhotos}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading || photos.length >= MAX_PHOTOS}
            className="flex h-15.5 w-full items-center justify-center gap-2.5 rounded-2xl border border-dashed border-ocean-teal/50 bg-white text-sm font-semibold text-ocean-teal transition-colors hover:bg-pale-sage/60 focus-visible:ring-2 focus-visible:ring-soft-mint focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ImagePlus className="h-5 w-5" aria-hidden="true" />
            <span>
              {photos.length >= MAX_PHOTOS ? "Photo limit reached" : "Add photos"}
            </span>
          </button>
          <p className="mt-2 text-xs text-charcoal/60">
            Up to {MAX_PHOTOS} photos. JPG, PNG or WebP, 5 MB each.
          </p>
          <ErrorText id="dispute-photos-error" message={errors.photos} />

          {photos.length > 0 && (
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {photos.map((photo, index) => (
                <PhotoThumb
                  key={`${photo.name}-${photo.size}-${photo.lastModified}-${index}`}
                  photo={photo}
                  disabled={isLoading}
                  onRemove={() => removePhoto(index)}
                />
              ))}
            </ul>
          )}
        </div>

        <TrackButton
          type="submit"
          loading={isLoading}
          loadingText="Submitting dispute…"
        >
          Submit Dispute
        </TrackButton>
      </form>
    </TrackStepShell>
  );
}