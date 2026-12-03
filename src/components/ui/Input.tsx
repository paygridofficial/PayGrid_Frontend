"use client";

import React, { forwardRef } from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: boolean;
  successMessage?: string;
  hint?: string;
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
  containerClassName?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      id,
      name,
      label,
      error,
      success = false,
      successMessage,
      hint,
      leftAddon,
      rightAddon,
      className = "",
      containerClassName = "",
      disabled,
      ...props
    },
    ref
  ) => {
    const inputId = id || name;
    const hasError = Boolean(error);
    const isSuccess = !hasError && (success || Boolean(successMessage));

    const errorId = inputId ? `${inputId}-error` : undefined;
    const successId = inputId ? `${inputId}-success` : undefined;
    const hintId = inputId ? `${inputId}-hint` : undefined;

    const describedBy =
      [
        hasError && errorId,
        isSuccess && successMessage && successId,
        !hasError && !isSuccess && hint && hintId,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    const stateClasses = hasError
      ? "border-error bg-error-soft/35 focus:border-error focus:bg-warm-ivory focus:ring-error/25"
      : isSuccess
      ? "border-success bg-success-soft/30 focus:border-success focus:bg-warm-ivory focus:ring-success/25"
      : "border-soft-mint/60 bg-warm-ivory focus:border-ocean-teal focus:bg-background focus:ring-soft-mint/35";

    return (
      <div className={`w-full font-sans ${containerClassName}`}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-charcoal"
          >
            {label}
          </label>
        )}

        <div className={`relative ${label ? "mt-1.5" : ""}`}>
          {leftAddon && (
            <div className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-charcoal/60">
              {leftAddon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            name={name}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={describedBy}
            className={`w-full rounded-lg border py-2.5 text-sm text-charcoal placeholder:text-charcoal/45 transition-all focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 ${
              leftAddon ? "pl-10" : "pl-4"
            } ${rightAddon ? "pr-11" : "pr-4"} ${stateClasses} ${className}`}
            {...props}
          />

          {rightAddon && (
            <div className="absolute inset-y-0 right-2.5 flex items-center">
              {rightAddon}
            </div>
          )}
        </div>

        {hasError ? (
          <p id={errorId} className="mt-1.5 text-xs font-medium text-error">
            {error}
          </p>
        ) : isSuccess && successMessage ? (
          <p
            id={successId}
            className="mt-1.5 text-xs font-medium text-success"
          >
            {successMessage}
          </p>
        ) : hint ? (
          <p id={hintId} className="mt-1.5 text-xs text-charcoal/65">
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;