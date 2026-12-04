// components/ui/Toast.tsx
"use client";

import React, { useEffect } from "react";

export type ToastVariant = "error" | "success" | "info";

export interface ToastProps {
  open: boolean;
  variant?: ToastVariant;
  title?: string;
  message: string | null | undefined;
  onClose: () => void;
  /** Auto-dismiss delay in ms. Defaults to 6000ms for success/info, disabled (null) for error. */
  duration?: number | null;
}

const defaultTitles: Record<ToastVariant, string> = {
  error: "Something went wrong",
  success: "Success",
  info: "Notice",
};

const Toast = ({
  open,
  variant = "info",
  title,
  message,
  onClose,
  duration,
}: ToastProps) => {
  const effectiveDuration =
    duration !== undefined ? duration : variant === "error" ? null : 6000;

  useEffect(() => {
    if (!open || !message || effectiveDuration === null) return;
    const timer = setTimeout(() => {
      onClose();
    }, effectiveDuration);
    return () => clearTimeout(timer);
  }, [open, message, effectiveDuration, onClose]);

  if (!open || !message) return null;

  const isError = variant === "error";
  const isSuccess = variant === "success";

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live="assertive"
      className="fixed inset-x-4 top-5 z-50 mx-auto max-w-md sm:inset-x-auto sm:right-6 sm:top-6 sm:w-full"
    >
      <div
        className={`flex items-start gap-3 rounded-2xl border bg-warm-ivory p-4 shadow-xl transition-all ${
          isError
            ? "border-error/40 shadow-error/10"
            : isSuccess
              ? "border-success/40 shadow-deep-teal/15"
              : "border-soft-mint/50 shadow-deep-teal/10"
        }`}
      >
        <div
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
            isError
              ? "bg-error-soft text-error"
              : isSuccess
                ? "bg-success-soft text-success"
                : "bg-pale-sage text-deep-teal"
          }`}
        >
          {isError ? (
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-11.25a.75.75 0 011.5 0v4.5a.75.75 0 01-1.5 0v-4.5zm.75 8a1 1 0 100-2 1 1 0 000 2z"
                clipRule="evenodd"
              />
            </svg>
          ) : isSuccess ? (
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p
            className={`text-xs font-bold tracking-tight ${
              isError ? "text-error" : "text-deep-teal"
            }`}
          >
            {title ?? defaultTitles[variant]}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-charcoal/80">
            {message}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Dismiss notification"
          className="rounded-lg p-1 text-charcoal/50 transition-colors hover:bg-pale-sage/60 hover:text-charcoal"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Toast;