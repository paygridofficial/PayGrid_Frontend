"use client";

import React, { forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-deep-teal text-warm-ivory shadow-sm hover:bg-ocean-teal focus-visible:ring-soft-mint",
  secondary:
    "bg-pale-sage text-deep-teal hover:bg-soft-mint/30 focus-visible:ring-ocean-teal",
  outline:
    "border border-soft-mint/70 bg-transparent text-charcoal hover:bg-pale-sage/50 hover:text-deep-teal focus-visible:ring-soft-mint",
  ghost:
    "bg-transparent text-charcoal/80 hover:bg-pale-sage/50 hover:text-ocean-teal focus-visible:ring-soft-mint",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "rounded-xl px-4 py-2 text-xs",
  md: "rounded-2xl px-6 py-3 text-sm",
  lg: "rounded-2xl px-7 py-3.5 text-base",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      type = "button",
      variant = "primary",
      size = "md",
      loading = false,
      loadingText,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={`inline-flex items-center justify-center gap-2 font-sans font-medium rounded-lg transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-65 disabled:active:scale-100 ${
          fullWidth ? "w-full" : ""
        } ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
        {...props}
      >
        {loading ? (
          <svg
            aria-hidden="true"
            className="h-4 w-4 animate-spin shrink-0"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}

        <span>{loading && loadingText ? loadingText : children}</span>

        {!loading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;