import type { ButtonHTMLAttributes, InputHTMLAttributes } from "react";

type TrackFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label?: string;
  error?: string;
};

export function TrackField({
  id,
  label,
  error,
  className = "",
  ...props
}: TrackFieldProps) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-2 block text-sm font-semibold text-charcoal"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-15.5 w-full rounded-2xl border bg-white px-5 text-base text-charcoal transition-all placeholder:text-charcoal/40 focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
          error
            ? "border-error focus:border-error focus:ring-error/25"
            : "border-soft-mint focus:border-ocean-teal focus:ring-soft-mint/35"
        } ${className}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-xs font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}

type TrackButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  loadingText?: string;
};

export function TrackButton({
  children,
  loading = false,
  loadingText,
  disabled,
  className = "",
  ...props
}: TrackButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex h-15.5 w-full items-center justify-center gap-2.5 rounded-2xl bg-ocean-teal text-[15px] font-semibold text-white shadow-lg shadow-deep-teal/15 transition-colors hover:bg-deep-teal focus-visible:ring-2 focus-visible:ring-soft-mint focus-visible:outline-none disabled:cursor-not-allowed disabled:bg-ocean-teal/40 disabled:shadow-none disabled:hover:bg-ocean-teal/40 ${className}`}
      {...props}
    >
      {loading && (
        <span
          aria-hidden="true"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      <span>{loading ? (loadingText ?? children) : children}</span>
    </button>
  );
}

export function FormError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="mb-4 rounded-xl border border-error/40 bg-error-soft px-4 py-2.5 text-xs font-medium text-error"
    >
      {message}
    </div>
  );
}