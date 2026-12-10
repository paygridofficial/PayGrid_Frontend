"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ImagePlus, Trash2, UploadCloud } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useCreatePaymentRequestMutation } from "@/store/api/paymentRequestsApi";
import {
  lineTotal,
  validatePaymentRequest,
  validatePictureFiles,
} from "@/validation/paymentRequest";
import { formatNaira } from "@/lib/format";
import { getApiErrorMessage } from "@/lib/errors";
import type {
  CreatedPaymentLink,
  PaymentRequestErrors,
} from "@/types/paymentRequest";
import PaymentLinkCreated from "./PaymentLinkCreated";

const PICTURES_REQUIRED = true; // flip when he confirms photos are optional
const FORM_EASE = [0.22, 1, 0.36, 1] as const;

type Picture = { id: string; file: File; url: string };
type FormErrors = PaymentRequestErrors & {
  form?: string;
  duration?: string;
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${Math.round(kb)} KB`;
  return `${(kb / 1024).toFixed(1)} MB`;
}

export default function CreatePaymentRequestForm({
  onSuccess,
  onCancel,
}: {
  onSuccess: () => void;
  onCancel: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [createRequest, { isLoading }] = useCreatePaymentRequestMutation();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    quantity: "1",
    unit_price: "",
    duration: "",
  });
  const [pictures, setPictures] = useState<Picture[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [created, setCreated] = useState<CreatedPaymentLink | null>(null);

  // Revoke any leftover preview URLs when the form unmounts.
  const picturesRef = useRef(pictures);
  useEffect(() => {
    picturesRef.current = pictures;
  }, [pictures]);
  useEffect(
    () => () => picturesRef.current.forEach((p) => URL.revokeObjectURL(p.url)),
    [],
  );

  const setField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
  };

  const addFiles = (incomingFiles: File[]) => {
    if (incomingFiles.length === 0) return;

    const combined = [...pictures.map((p) => p.file), ...incomingFiles];
    const problem = validatePictureFiles(combined);
    if (problem) {
      setErrors((prev) => ({ ...prev, pictures: problem }));
      return;
    }

    setErrors((prev) => ({ ...prev, pictures: undefined }));
    const nextItems: Picture[] = incomingFiles.map((file, idx) => ({
      id: `${file.name}-${file.size}-${file.lastModified}-${Date.now()}-${idx}`,
      file,
      url: URL.createObjectURL(file),
    }));
    setPictures((prev) => [...prev, ...nextItems]);
  };

  const handlePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const chosen = Array.from(e.target.files ?? []);
    e.target.value = ""; // lets the vendor pick the same file again
    addFiles(chosen);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLoading) return;
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (isLoading) return;

    const dropped = Array.from(e.dataTransfer.files ?? []).filter((file) =>
      ["image/jpeg", "image/png", "image/webp"].includes(file.type),
    );
    if (dropped.length === 0) {
      setErrors((prev) => ({
        ...prev,
        pictures: "Please drop valid JPG, PNG, or WebP images.",
      }));
      return;
    }
    addFiles(dropped);
  };

  const removePicture = (id: string) => {
    setPictures((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((p) => p.id !== id);
    });
    setErrors((prev) => ({ ...prev, pictures: undefined }));
  };

  const clearAllPictures = () => {
    pictures.forEach((p) => URL.revokeObjectURL(p.url));
    setPictures([]);
    setErrors((prev) => ({ ...prev, pictures: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const values = { ...form, pictures: pictures.map((p) => p.file) };
    const nextErrors = validatePaymentRequest(values, {
      picturesRequired: PICTURES_REQUIRED,
    });
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const parsedDuration = Number(values.duration);

    try {
      const result = await createRequest({
        name: values.name.trim(),
        description: values.description.trim() || undefined,
        quantity: Number(values.quantity),
        unit_price: Number(values.unit_price),
        duration: Number.isFinite(parsedDuration) ? parsedDuration : 0,
        pictures: values.pictures,
      }).unwrap();
      pictures.forEach((p) => URL.revokeObjectURL(p.url));
      setPictures([]);
      setCreated(result);
    } catch (err) {
      setErrors({
        form: getApiErrorMessage(
          err,
          "We couldn't create the payment request. Please try again.",
        ),
      });
    }
  };

  const total = lineTotal(form.quantity, form.unit_price);

  if (created) {
    return (
      <PaymentLinkCreated
        link={created}
        itemName={form.name.trim()}
        onDone={onSuccess}
      />
    );
  }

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
        id="pr-name"
        name="name"
        label="What is the buyer paying for?"
        value={form.name}
        error={errors.name}
        disabled={isLoading}
        onChange={(e) => setField("name", e.target.value)}
        placeholder="Nike Air Max, size 42"
      />

      <div>
        <label
          htmlFor="pr-description"
          className="mb-1 block text-sm font-medium text-charcoal"
        >
          Description (optional)
        </label>
        <textarea
          id="pr-description"
          rows={3}
          value={form.description}
          disabled={isLoading}
          onChange={(e) => setField("description", e.target.value)}
          placeholder="Condition, delivery details, or buyer notes..."
          className="w-full rounded-xl border border-soft-mint/60 bg-warm-ivory px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-ocean-teal focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Input
          id="pr-quantity"
          name="quantity"
          label="Quantity"
          inputMode="numeric"
          value={form.quantity}
          error={errors.quantity}
          disabled={isLoading}
          onChange={(e) => setField("quantity", e.target.value)}
        />
        <Input
          id="pr-price"
          name="unit_price"
          label="Price per item (₦)"
          inputMode="numeric"
          value={form.unit_price}
          error={errors.unit_price}
          disabled={isLoading}
          onChange={(e) => setField("unit_price", e.target.value)}
          placeholder="45000"
        />
        <Input
          id="pr-duration"
          name="duration"
          label="Duration (hours)"
          inputMode="numeric"
          value={form.duration}
          error={errors.duration}
          disabled={isLoading}
          onChange={(e) => setField("duration", e.target.value)}
          placeholder="24"
        />
      </div>

      {total > 0 && (
        <div className="flex items-center justify-between rounded-xl border border-soft-mint/50 bg-pale-sage/55 px-4 py-2.5">
          <span className="text-xs font-medium text-charcoal/75">
            Buyer escrow total
          </span>
          <span className="font-mono text-sm font-bold text-deep-teal tabular-nums">
            {formatNaira(total)}
          </span>
        </div>
      )}

      {/* Multi-Photo Upload Zone */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="pr-pictures"
            className="block text-sm font-medium text-charcoal"
          >
            Item photos{PICTURES_REQUIRED ? "" : " (optional)"}
          </label>
          <div className="flex items-center gap-3">
            {pictures.length > 0 && (
              <>
                <span className="font-mono text-xs font-medium text-ocean-teal tabular-nums">
                  {pictures.length} {pictures.length === 1 ? "photo" : "photos"}
                </span>
                <button
                  type="button"
                  onClick={clearAllPictures}
                  disabled={isLoading}
                  className="text-xs font-medium text-charcoal/65 underline-offset-2 transition-colors hover:text-charcoal hover:underline disabled:opacity-50"
                >
                  Clear all
                </button>
              </>
            )}
          </div>
        </div>

        <input
          ref={fileInputRef}
          id="pr-pictures"
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={handlePick}
          disabled={isLoading}
          className="sr-only"
        />

        <div
          role="button"
          tabIndex={isLoading ? -1 : 0}
          aria-label="Upload item photos"
          onClick={() => !isLoading && fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (isLoading) return;
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
            isDragging
              ? "border-ocean-teal bg-pale-sage/80"
              : errors.pictures
                ? "border-error/60 bg-error-soft/40 hover:bg-error-soft/60"
                : "border-soft-mint/75 bg-pale-sage/35 hover:border-ocean-teal/60 hover:bg-pale-sage/55"
          } ${isLoading ? "cursor-not-allowed opacity-60" : ""}`}
        >
          <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-deep-teal/10 text-deep-teal">
            {isDragging ? (
              <UploadCloud className="h-5 w-5 text-ocean-teal" />
            ) : (
              <ImagePlus className="h-5 w-5 text-ocean-teal" />
            )}
          </div>

          <p className="text-sm font-semibold text-deep-teal">
            {isDragging
              ? "Drop photos to attach"
              : pictures.length > 0
                ? "Add more photos"
                : "Click to select or drag & drop photos"}
          </p>
          <p className="mt-1 text-xs text-charcoal/65">
            Select multiple images at once · JPG, PNG, or WebP
          </p>
        </div>

        {errors.pictures && (
          <p role="alert" className="text-xs font-medium text-error">
            {errors.pictures}
          </p>
        )}

        {/* Uploaded Image Preview Grid */}
        {pictures.length > 0 && (
          <ul className="grid grid-cols-2 gap-2.5 pt-1 sm:grid-cols-3">
            <AnimatePresence initial={false}>
              {pictures.map((p, index) => (
                <motion.li
                  key={p.id}
                  layout={!prefersReducedMotion}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.94, y: 6 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.92 }
                  }
                  transition={{ duration: 0.2, ease: FORM_EASE }}
                  className="group relative overflow-hidden rounded-xl border border-soft-mint/60 bg-pale-sage/40"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-deep-teal/5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.url}
                      alt={p.file.name}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-103"
                    />
                    <span className="absolute top-2 left-2 rounded-md bg-deep-teal/85 px-1.5 py-0.5 font-mono text-[10px] font-medium text-warm-ivory">
                      #{index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removePicture(p.id);
                      }}
                      disabled={isLoading}
                      aria-label={`Remove ${p.file.name}`}
                      className="absolute top-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-lg bg-charcoal/80 text-warm-ivory transition-colors hover:bg-error disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="border-t border-soft-mint/40 bg-warm-ivory/90 px-2.5 py-1.5">
                    <p className="truncate text-xs font-medium text-charcoal">
                      {p.file.name}
                    </p>
                    <p className="font-mono text-[10px] text-charcoal/55 tabular-nums">
                      {formatFileSize(p.file.size)}
                    </p>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>

      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="md"
          loading={isLoading}
          loadingText="Creating…"
        >
          Create payment request
        </Button>
      </div>
    </form>
  );
}
