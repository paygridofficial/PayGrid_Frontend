import React from "react";

export default function PaySkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="mx-auto flex min-h-[55vh] w-full max-w-md flex-col items-center justify-center"
    >
      <div className="relative flex h-12 w-12 items-center justify-center">
        <span
          aria-hidden="true"
          className="h-12 w-12 rounded-full border-4 border-pale-sage border-t-ocean-teal motion-safe:animate-spin"
        />
      </div>

      <p className="mt-4 font-heading text-base font-bold text-deep-teal">
        Loading payment details
      </p>
      <p className="mt-1 text-xs leading-relaxed text-charcoal/65">
        Fetching item info and secure checkout options...
      </p>
    </div>
  );
}
