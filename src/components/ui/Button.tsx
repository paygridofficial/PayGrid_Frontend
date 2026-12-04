// components/ui/Button.tsx
"use client";

import React from "react";
import Link from "next/link";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
  href?: string;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
}

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-gradient-to-r from-ocean-teal via-ocean-teal to-deep-teal bg-[length:200%_100%] bg-[position:100%_0] text-warm-ivory shadow-md shadow-deep-teal/20 hover:bg-[position:0_0]",
  secondary:
    "border border-soft-mint bg-gradient-to-r from-pale-sage via-pale-sage to-background bg-[length:200%_100%] bg-[position:100%_0] text-deep-teal hover:border-ocean-teal hover:bg-[position:0_0]",
  ghost:
    "bg-gradient-to-r from-pale-sage/75 via-pale-sage/75 to-transparent bg-[length:200%_100%] bg-[position:100%_0] text-charcoal hover:bg-[position:0_0] hover:text-deep-teal",
};

const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-4 text-xs rounded-lg gap-1.5",
  md: "h-11 px-6 text-sm rounded-xl gap-2",
  lg: "h-12 px-7 text-sm rounded-xl gap-2.5",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  loadingText,
  href,
  leftIcon,
  rightIcon,
  className = "",
  disabled,
  ...props
}: ButtonProps) => {
  const classes = `inline-flex shrink-0 items-center justify-center whitespace-nowrap font-sans font-semibold transition-[background-position,border-color,color,box-shadow] duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-mint disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 ${
    variantStyles[variant]
  } ${sizeStyles[size]} ${fullWidth ? "w-full" : ""} ${className}`;

  const content = (
    <>
      {loading ? (
        <>
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
          <span>{loadingText ?? children}</span>
        </>
      ) : (
        <>
          {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && (
            <span className="inline-flex shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5">
              {rightIcon}
            </span>
          )}
        </>
      )}
    </>
  );

  if (href && !disabled && !loading) {
    return (
      <Link href={href} className={`group ${classes}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      disabled={disabled || loading}
      className={`group ${classes}`}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;